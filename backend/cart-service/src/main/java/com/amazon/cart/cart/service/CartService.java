
package com.amazon.cart.cart.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import com.amazon.cart.cart.dto.CreateOrderRequest;
import com.amazon.cart.cart.dto.ProductDto;
import com.amazon.cart.cart.entity.CartItem;
import com.amazon.cart.cart.repository.CartRepository;

@Service
public class CartService {

    private final CartRepository cartRepository;
    private final RestClient restClient;
    private final OrderServiceClient orderServiceClient;

    public CartService(
            CartRepository cartRepository,
            RestClient.Builder restClientBuilder,
            OrderServiceClient orderServiceClient) {

        this.cartRepository = cartRepository;
        this.restClient = restClientBuilder.build();
        this.orderServiceClient = orderServiceClient;
    }

    // Add product to cart
    public CartItem addToCart(CartItem item) {

        ProductDto product = restClient.get()
                .uri("http://product-service/products/{id}", item.getProductId())
                .retrieve()
                .body(ProductDto.class);

        if (product == null) {
            throw new RuntimeException("Product not found");
        }

        if (item.getQuantity() <= 0) {
            throw new RuntimeException("Quantity must be greater than zero");
        }

        CartItem existing = cartRepository.findByUserIdAndProductId(
                item.getUserId(), item.getProductId());

        int totalQuantity = item.getQuantity();

        if (existing != null) {
            totalQuantity += existing.getQuantity();
        }

        if (totalQuantity > product.getStockQuantity()) {
            throw new RuntimeException("Insufficient stock");
        }

        item.setPrice(product.getPrice());

        if (existing != null) {
            existing.setQuantity(totalQuantity);
            existing.setPrice(product.getPrice());
            return cartRepository.save(existing);
        }

        return cartRepository.save(item);
    }

    // Get cart by user ID
    public List<CartItem> getCart(Long userId) {
        return cartRepository.findByUserId(userId);
    }

    // Update quantity
    public CartItem updateQuantity(Long userId, Long productId, int quantity) {

        if (quantity <= 0) {
            throw new RuntimeException("Quantity must be greater than zero");
        }

        CartItem item = cartRepository.findByUserIdAndProductId(userId, productId);

        if (item == null) {
            throw new RuntimeException("Cart item not found");
        }

        ProductDto product = restClient.get()
                .uri("http://product-service/products/{id}", productId)
                .retrieve()
                .body(ProductDto.class);

        if (product == null) {
            throw new RuntimeException("Product not found");
        }

        if (quantity > product.getStockQuantity()) {
            throw new RuntimeException("Requested quantity exceeds available stock");
        }

        item.setQuantity(quantity);

        return cartRepository.save(item);
    }

    // Remove item from cart
    public void removeItem(Long userId, Long productId) {

        CartItem item = cartRepository.findByUserIdAndProductId(userId, productId);

        if (item == null) {
            throw new RuntimeException("Cart item not found");
        }

        cartRepository.delete(item);
    }

    // Clear entire cart
    public void clearCart(Long userId) {

        List<CartItem> items = cartRepository.findByUserId(userId);

        cartRepository.deleteAll(items);
    }

    // Checkout
    public String checkout(Long userId) {

        List<CartItem> items = cartRepository.findByUserId(userId);

        if (items.isEmpty()) {
            throw new RuntimeException("Cart is empty");
        }

        for (CartItem item : items) {

            CreateOrderRequest request = new CreateOrderRequest(
                    item.getUserId(),
                    item.getProductId(),
                    item.getQuantity()
            );

            orderServiceClient.placeOrder(request);
        }

        cartRepository.deleteAll(items);

        return "Order placed successfully";
    }
}
