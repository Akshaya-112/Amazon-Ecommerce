
package com.amazon.cart.cart.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.amazon.cart.cart.entity.CartItem;
import com.amazon.cart.cart.service.CartService;

@RestController
@RequestMapping("/cart")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    // Add item to cart
    @PostMapping("/add")
    public CartItem addToCart(@RequestBody CartItem item) {
        return cartService.addToCart(item);
    }

    // Get user's cart
    @GetMapping("/{userId}")
    public List<CartItem> getCart(@PathVariable Long userId) {
        return cartService.getCart(userId);
    }

    // Update quantity
    @PutMapping("/update")
    public CartItem updateQuantity(@RequestBody CartItem item) {
        return cartService.updateQuantity(
                item.getUserId(),
                item.getProductId(),
                item.getQuantity()
        );
    }

    // Remove item from cart
    @DeleteMapping("/remove/{userId}/{productId}")
    public String removeItem(
            @PathVariable Long userId,
            @PathVariable Long productId) {

        cartService.removeItem(userId, productId);
        return "Item removed from cart";
    }

    // Clear entire cart
    @DeleteMapping("/clear/{userId}")
    public String clearCart(@PathVariable Long userId) {
        cartService.clearCart(userId);
        return "Cart cleared successfully";
    }
    
    @PostMapping("/checkout/{userId}")
    public String checkout(@PathVariable Long userId) {
        return cartService.checkout(userId);
    }
}
