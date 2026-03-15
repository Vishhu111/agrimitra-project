package com.agrimitra.services;

import com.agrimitra.dto.BidRequest;
import com.agrimitra.entities.ApplicationUser;
import com.agrimitra.entities.Bid;
import com.agrimitra.entities.BidStatus;
import com.agrimitra.entities.Product;
import com.agrimitra.entities.ProductStatus;
import com.agrimitra.repositories.BidRepository;
import com.agrimitra.repositories.ProductRepository;
import com.agrimitra.repositories.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class VendorService {

    private final ProductRepository productRepository;
    private final BidRepository bidRepository;
    private final UserRepository userRepository;
    private final com.agrimitra.repositories.OrderRepository orderRepository;

    public List<Product> getAvailableProducts() {
        return productRepository.findByStatus(ProductStatus.APPROVED);
    }

    public Bid placeBid(String accountId, BidRequest request) {
        ApplicationUser vendor = userRepository.findByAccountId(accountId)
                .orElseThrow(() -> new RuntimeException("Vendor not found"));

        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found"));

        Double markedUpMinimumPrice = product.getMinimumPrice() * 1.02;

        if(request.getAmount() < markedUpMinimumPrice) {
            throw new RuntimeException("Bid amount is less than the minimum price.");
        }

        Bid bid = new Bid();
        bid.setProduct(product);
        bid.setVendor(vendor);
        bid.setAmount(request.getAmount());
        bid.setVendorLocation(request.getVendorLocation());
        bid.setDistanceFromFarmer(request.getDistanceFromFarmer());
        bid.setStatus(BidStatus.PENDING);

        return bidRepository.save(bid);
    }

    public List<Bid> getMyBids(String accountId) {
        ApplicationUser vendor = userRepository.findByAccountId(accountId)
                .orElseThrow(() -> new RuntimeException("Vendor not found"));
        return bidRepository.findByVendorId(vendor.getId());
    }

    public List<com.agrimitra.entities.Order> getMyOrders(String accountId) {
        ApplicationUser vendor = userRepository.findByAccountId(accountId)
                .orElseThrow(() -> new RuntimeException("Vendor not found"));
        return orderRepository.findByWinningBidVendorId(vendor.getId());
    }

    public com.agrimitra.entities.Order payOrder(Long orderId) {
        com.agrimitra.entities.Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        order.setPaymentStatus("VERIFYING");
        return orderRepository.save(order);
    }
    
    public com.agrimitra.entities.Order confirmDelivery(String accountId, Long orderId) {
        ApplicationUser vendor = userRepository.findByAccountId(accountId)
                .orElseThrow(() -> new RuntimeException("Vendor not found"));

        com.agrimitra.entities.Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        
        // Ensure this vendor actually owns the order
        if(!order.getWinningBid().getVendor().getId().equals(vendor.getId())) {
            throw new RuntimeException("Unauthorized to confirm this order");
        }

        order.setDeliveryStatus("COMPLETED");
        return orderRepository.save(order);
    }

    public com.agrimitra.entities.Order submitRating(String accountId, Long orderId, Integer stars) {
        ApplicationUser vendor = userRepository.findByAccountId(accountId)
                .orElseThrow(() -> new RuntimeException("Vendor not found"));

        com.agrimitra.entities.Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
                
        if(order.getIsRated() != null && order.getIsRated()) {
            throw new RuntimeException("Order has already been rated");
        }
        
        // Ensure this vendor actually owns the order
        if(!order.getWinningBid().getVendor().getId().equals(vendor.getId())) {
            throw new RuntimeException("Unauthorized to rate this order");
        }

        ApplicationUser farmer = order.getWinningBid().getProduct().getFarmer();
        
        Double currentRating = farmer.getRating() == null ? 0.0 : farmer.getRating();
        Integer currentCount = farmer.getRatingCount() == null ? 0 : farmer.getRatingCount();
        
        Double newRating = ((currentRating * currentCount) + stars) / (currentCount + 1);
        
        farmer.setRating(newRating);
        farmer.setRatingCount(currentCount + 1);
        userRepository.save(farmer);

        order.setIsRated(true);
        return orderRepository.save(order);
    }
}
