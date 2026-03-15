package com.agrimitra.controllers;

import com.agrimitra.dto.ProductRequest;
import com.agrimitra.entities.Product;
import com.agrimitra.services.FarmerService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/farmer")
@RequiredArgsConstructor
public class FarmerController {

    private final FarmerService farmerService;

    @PostMapping("/products")
    public ResponseEntity<Product> addProduct(@RequestBody ProductRequest request) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        Product product = farmerService.addProduct(auth.getName(), request);
        return ResponseEntity.ok(product);
    }

    @GetMapping("/products")
    public ResponseEntity<List<Product>> getMyProducts() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        return ResponseEntity.ok(farmerService.getMyProducts(auth.getName()));
    }

    @GetMapping("/payments")
    public ResponseEntity<List<com.agrimitra.entities.Order>> getMyPayments() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        return ResponseEntity.ok(farmerService.getMyPayments(auth.getName()));
    }

    @GetMapping("/profile")
    public ResponseEntity<com.agrimitra.entities.ApplicationUser> getProfile() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        return ResponseEntity.ok(farmerService.getProfile(auth.getName()));
    }
}
