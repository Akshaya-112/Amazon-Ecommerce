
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
        if (product.getStockQuantity() < 0) {
            throw new RuntimeException(
                    "Stock quantity cannot be negative");
        }

        return productRepository.save(product);
    }

    // Get all products
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    // Get product by ID
    public Product getProductById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Product not found"));
    }

    // Delete product
    public void deleteProduct(Long id) {
        Product product = getProductById(id);
        productRepository.delete(product);
    }

    // Reduce stock when an order is placed
    public void reduceStock(Long productId, int quantity) {

        if (quantity <= 0) {
            throw new RuntimeException(
                    "Quantity must be greater than zero");
        }

        Product product = getProductById(productId);

        if (product.getStockQuantity() < quantity) {
            throw new RuntimeException("Insufficient stock");
        }

        product.setStockQuantity(
                product.getStockQuantity() - quantity);

        productRepository.save(product);
    }

    // Restore stock when an order is cancelled
    public Product restoreStock(Long productId, int quantity) {

        if (quantity <= 0) {
            throw new RuntimeException(
                    "Quantity must be greater than zero");
        }

        Product product = getProductById(productId);

        product.setStockQuantity(
                product.getStockQuantity() + quantity);

        return productRepository.save(product);
    }

    // Update existing product
    public Product updateProduct(Long id, Product updatedProduct) {

        Product existingProduct = getProductById(id);

        if (updatedProduct.getStockQuantity() < 0) {
            throw new RuntimeException(
                    "Stock quantity cannot be negative");
        }

        existingProduct.setName(updatedProduct.getName());
        existingProduct.setDescription(updatedProduct.getDescription());
        existingProduct.setPrice(updatedProduct.getPrice());
        existingProduct.setStockQuantity(
                updatedProduct.getStockQuantity());
        existingProduct.setImageUrl(updatedProduct.getImageUrl());

        return productRepository.save(existingProduct);
    }

    // Direct stock update for Admin
    public Product updateStock(Long id, int quantity) {

        if (quantity < 0) {
            throw new RuntimeException(
                    "Stock quantity cannot be negative");
        }

        Product product = getProductById(id);

        product.setStockQuantity(quantity);

        return productRepository.save(product);
    }
}
