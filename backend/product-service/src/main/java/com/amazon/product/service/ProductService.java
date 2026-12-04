package com.amazon.product.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.amazon.product.entity.Product;
import com.amazon.product.repository.ProductRepository;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    // Add a new product
    public Product saveProduct(Product product) {
        return productRepository.save(product);
    }

    // Get all products
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    // Get a product by ID
    public Product getProductById(Long id) {
        return productRepository.findById(id).orElse(null);
    }

    // Delete a product
    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
 
    }
    
    

    public void reduceStock(Long productId, int quantity) {

        Product product = productRepository.findById(productId)
                .orElseThrow(() ->
                        new RuntimeException("Product not found"));

        if (quantity <= 0) {
            throw new RuntimeException(
                    "Quantity must be greater than zero");
        }

        if (product.getStockQuantity() < quantity) {
            throw new RuntimeException(
                    "Insufficient stock");
        }

        product.setStockQuantity(
                product.getStockQuantity() - quantity);

        productRepository.save(product);
    }
    
}