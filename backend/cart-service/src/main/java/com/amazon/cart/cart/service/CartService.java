package com.amazon.cart.cart.service;

import java.util.List;
import com.amazon.cart.cart.dto.CreateOrderRequest;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import com.amazon.cart.cart.service.OrderServiceClient;

import com.amazon.cart.cart.entity.CartItem;
import com.amazon.cart.cart.repository.CartRepository;
import com.amazon.cart.cart.dto.ProductDto;

@Service
public class CartService {

    private final CartRepository cartRepository;
    private final RestClient restClient;
	private final OrderServiceClient orderServiceClient;

	
	public CartService(CartRepository cartRepository,
            RestClient.Builder restClientBuilder,
            OrderServiceClient orderServiceClient) {

this.cartRepository = cartRepository;
this.restClient = restClientBuilder.build();
this.orderServiceClient = orderServiceClient;
}
    // Add product to cart
    public CartItem addToCart(CartItem item) {

        // 1. Get product from Product Service using Eureka
        ProductDto product = restClient.get()
                .uri("http://product-service/products/{id}", item.getProductId())
                .retrieve()
                .body(ProductDto.class);

        // 2. Check whether product exists
        if (product == null) {
            throw new RuntimeException("Product not found");
        }

        // 3. Check quantity
        if (item.getQuantity() <= 0) {
            throw new RuntimeException("Quantity must be greater than zero");
        }

        // 4. Check if the product already exists in this user's cart
        CartItem existing = cartRepository.findByUserIdAndProductId(
                item.getUserId(), item.getProductId());

        int totalQuantity = item.getQuantity();

        if (existing != null) {
            totalQuantity = existing.getQuantity() + item.getQuantity();
        }

        // 5. Check available product stock
        if (totalQuantity > product.getStockQuantity()) {
            throw new RuntimeException("Insufficient stock");
        }

        // 6. Get the actual product price from Product Service
        item.setPrice(product.getPrice());

        // 7. If product already exists in cart, increase quantity
        if (existing != null) {

            existing.setQuantity(totalQuantity);
            existing.setPrice(product.getPrice());

            return cartRepository.save(existing);
        }

        // 8. Otherwise save new cart item
        return cartRepository.save(item);
    }

    // Get cart by user ID
    public List<CartItem> getCart(Long userId) {
        return cartRepository.findByUserId(userId);
    }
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

    // Update quantity
    public CartItem updateQuantity(Long userId, Long productId, int quantity) {

        CartItem item = cartRepository.findByUserIdAndProductId(userId, productId);

        if (item != null) {
            item.setQuantity(quantity);
            return cartRepository.save(item);
        }

        return null;
    }

    // Remove item from cart
    public void removeItem(Long userId, Long productId) {

        CartItem item = cartRepository.findByUserIdAndProductId(userId, productId);

        if (item != null) {
            cartRepository.delete(item);
        }
    }

    // Clear entire cart
    public void clearCart(Long userId) {

        List<CartItem> items = cartRepository.findByUserId(userId);

        cartRepository.deleteAll(items);
    }
}