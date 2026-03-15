package com.agrimitra.services;

import com.agrimitra.entities.Bid;
import com.agrimitra.entities.BidStatus;
import com.agrimitra.entities.Order;
import com.agrimitra.entities.Product;
import com.agrimitra.entities.ProductStatus;
import com.agrimitra.repositories.BidRepository;
import com.agrimitra.repositories.OrderRepository;
import com.agrimitra.repositories.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final ProductRepository productRepository;
    private final BidRepository bidRepository;
    private final OrderRepository orderRepository;

    public List<Product> getPendingProducts() {
        return productRepository.findByStatus(ProductStatus.PENDING);
    }

    public List<Product> getApprovedProducts() {
        return productRepository.findByStatus(ProductStatus.APPROVED);
    }

    @Transactional
    public Product approveProduct(Long productId) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        product.setStatus(ProductStatus.APPROVED);
        return productRepository.save(product);
    }

    @Transactional
    public Product rejectProduct(Long productId) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        product.setStatus(ProductStatus.REJECTED);
        return productRepository.save(product);
    }

    public List<Bid> getBiddingPanel(Long productId) {
        // Find by amount desc, so highest is first. Then we can resolve nearest location on frontend or map
        return bidRepository.findByProductIdOrderByAmountDesc(productId);
    }

    @Transactional
    public Order selectWinningBid(Long bidId) {
        Bid winningBid = bidRepository.findById(bidId)
                .orElseThrow(() -> new RuntimeException("Bid not found"));
        
        // Mark bid as WON
        winningBid.setStatus(BidStatus.WON);
        bidRepository.save(winningBid);

        // Mark product as SOLD
        Product product = winningBid.getProduct();
        product.setStatus(ProductStatus.SOLD);
        productRepository.save(product);

        // Mark all other bids as LOST
        List<Bid> allBids = bidRepository.findByProductId(product.getId());
        for (Bid b : allBids) {
            if (!b.getId().equals(bidId)) {
                b.setStatus(BidStatus.LOST);
                bidRepository.save(b);
            }
        }

        // Create Order
        Order order = new Order();
        order.setWinningBid(winningBid);
        order.setPaymentStatus("PENDING");
        order.setDeliveryStatus("PENDING");
        
        // Calculate financials
        // Calculate financials with 2% hidden vendor commission
        Double bidAmount = winningBid.getAmount(); // Admin sees full bid with commission
        Double baseAmount = bidAmount / 1.02; // What farmer actually asked for + their extra margin
        Double commission = bidAmount - baseAmount; // 2% markup Admin takes
        
        Double deliveryCharges = 1500.0; // Mock fixed delivery charge or could be dynamic
        order.setAmountPaidByVendor(bidAmount + deliveryCharges);
        order.setDeliveryCharges(deliveryCharges);
        
        order.setCommission(commission);
        order.setFinalAmountToFarmer(baseAmount);
        
        order.setCurrentLocation(product.getLocation());
        order.setEstimatedDeliveryTime("3 Days");

        return orderRepository.save(order);
    }
    
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    @Transactional
    public Order updatePaymentStatus(Long orderId, String status) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        order.setPaymentStatus(status); // COMPLETED etc
        return orderRepository.save(order);
    }

    @Transactional
    public Order updateDeliveryStatus(Long orderId, String status) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        order.setDeliveryStatus(status); // PICKUP, TRANSIT, DELIVERED
        return orderRepository.save(order);
    }
}
