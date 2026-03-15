package com.agrimitra.services;

import com.agrimitra.dto.ProductRequest;
import com.agrimitra.entities.ApplicationUser;
import com.agrimitra.entities.Product;
import com.agrimitra.entities.ProductStatus;
import com.agrimitra.repositories.ProductRepository;
import com.agrimitra.repositories.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FarmerService {

    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final com.agrimitra.repositories.OrderRepository orderRepository;

    public Product addProduct(String accountId, ProductRequest request) {
        ApplicationUser farmer = userRepository.findByAccountId(accountId)
                .orElseThrow(() -> new RuntimeException("Farmer not found"));

        Product product = new Product();
        product.setFarmer(farmer);
        product.setName(request.getName());
        product.setQualityGrade(request.getQualityGrade());
        product.setQuantity(request.getQuantity());
        product.setMinimumPrice(request.getMinimumPrice());
        product.setLocation(request.getLocation());
        product.setStatus(ProductStatus.PENDING);
        
        return productRepository.save(product);
    }

    public List<Product> getMyProducts(String accountId) {
        ApplicationUser farmer = userRepository.findByAccountId(accountId)
                .orElseThrow(() -> new RuntimeException("Farmer not found"));
        return productRepository.findByFarmerId(farmer.getId());
    }

    public List<com.agrimitra.entities.Order> getMyPayments(String accountId) {
        ApplicationUser farmer = userRepository.findByAccountId(accountId)
                .orElseThrow(() -> new RuntimeException("Farmer not found"));
        return orderRepository.findByWinningBidProductFarmerId(farmer.getId());
    }

    public ApplicationUser getProfile(String accountId) {
        return userRepository.findByAccountId(accountId)
                .orElseThrow(() -> new RuntimeException("Farmer not found"));
    }
}
