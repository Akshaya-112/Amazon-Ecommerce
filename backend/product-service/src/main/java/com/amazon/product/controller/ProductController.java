
package com.amazon.product.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.amazon.product.entity.Product;
import com.amazon.product.service.ProductService;

@RestController
@RequestMapping("/products")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    // Add a product
    @PostMapping
    public Product addProduct(@RequestBody Product product) {
        return productService.saveProduct(product);
    }

    // Get all products
    @GetMapping
    public List<Product> getAllProducts() {
        return productService.getAllProducts();
    }

    // Get product by ID
    @GetMapping("/{id}")
    public Product getProductById(@PathVariable Long id) {
        return productService.getProductById(id);
    }

    // Delete product
    @DeleteMapping("/{id}")
    public void deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
    }

    // Reduce stock when an order is placed
    @PutMapping("/{id}/reduce-stock")
    public String reduceStock(
            @PathVariable Long id,
            @RequestParam int quantity) {

        productService.reduceStock(id, quantity);

        return "Product stock reduced successfully";
    }

    // Restore stock when an order is cancelled
    @PutMapping("/{id}/restore-stock")
    public Product restoreStock(
            @PathVariable Long id,
            @RequestParam int quantity) {

        return productService.restoreStock(id, quantity);
    }

    // Update entire product
    @PutMapping("/{id}")
    public Product updateProduct(
            @PathVariable Long id,
            @RequestBody Product product) {

        return productService.updateProduct(id, product);
    }

    // Update stock directly from Admin Dashboard
    @PutMapping("/{id}/stock")
    public Product updateStock(
            @PathVariable Long id,
            @RequestParam int quantity) {

        return productService.updateStock(id, quantity);
    }
}
