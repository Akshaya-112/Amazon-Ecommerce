
package com.amazon.order.service;

import java.util.List;
import java.util.Arrays;

import org.springframework.stereotype.Service;

import com.amazon.order.client.ProductClient;
import com.amazon.order.dto.ProductDto;
import com.amazon.order.entity.Order;
import com.amazon.order.repository.OrderRepository;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductClient productClient;

    public OrderService(
            OrderRepository orderRepository,
            ProductClient productClient) {

        this.orderRepository = orderRepository;
        this.productClient = productClient;
    }

    // Create an order
    public Order createOrder(Order order) {

        if (order.getQuantity() <= 0) {
            throw new RuntimeException(
                    "Order quantity must be greater than zero");
        }

        ProductDto product =
                productClient.getProductById(order.getProductId());

        if (product == null) {
            throw new RuntimeException("Product not found");
        }

        if (product.getStockQuantity() < order.getQuantity()) {
            throw new RuntimeException(
                    "Insufficient stock for this product");
        }

        order.setProductName(product.getName());
        order.setProductImageUrl(product.getImageUrl());
        order.setProductPrice(product.getPrice());

        productClient.reduceStock(
                order.getProductId(),
                order.getQuantity());

        order.setTotalPrice(
                product.getPrice() * order.getQuantity());

        order.setStatus("PLACED");

        return orderRepository.save(order);
    }

    // Get all orders
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    // Get order by ID
    public Order getOrderById(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Order not found"));
    }

    // Delete an order
    public void deleteOrder(Long id) {
        orderRepository.deleteById(id);
    }

    // Mark order as paid
    public Order markOrderPaid(Long orderId) {
        Order order = getOrderById(orderId);
        order.setStatus("PAID");
        return orderRepository.save(order);
    }

    // Customer: Cancel order and restore stock
    public Order cancelOrder(Long orderId) {

        Order order = getOrderById(orderId);

        String currentStatus = order.getStatus() == null
                ? ""
                : order.getStatus().toUpperCase();

        if (!currentStatus.equals("PLACED")
                && !currentStatus.equals("CONFIRMED")) {

            throw new RuntimeException(
                    "This order cannot be cancelled because it is "
                            + currentStatus);
        }

        productClient.restoreStock(
                order.getProductId(),
                order.getQuantity());

        order.setStatus("CANCELLED");

        return orderRepository.save(order);
    }

    // Admin: Update order status
    public Order updateOrderStatus(Long orderId, String newStatus) {

        Order order = getOrderById(orderId);

        if (newStatus == null || newStatus.trim().isEmpty()) {
            throw new RuntimeException("Order status is required");
        }

        String status = newStatus.trim().toUpperCase();

        List<String> allowedStatuses = Arrays.asList(
                "PLACED",
                "CONFIRMED",
                "SHIPPED",
                "DELIVERED",
                "PAID",
                "CANCELLED"
        );

        if (!allowedStatuses.contains(status)) {
            throw new RuntimeException("Invalid order status");
        }

        // Admin cancellation does not restore stock here.
        // Customer cancellation continues using cancelOrder().
        order.setStatus(status);

        return orderRepository.save(order);
    }
    
 // Delete all orders
    public void deleteAllOrders() {
        orderRepository.deleteAll();
    }
}
