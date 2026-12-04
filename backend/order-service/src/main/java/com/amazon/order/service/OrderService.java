
package com.amazon.order.service;

import java.util.List;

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

    public Order createOrder(Order order) {

        if (order.getQuantity() <= 0) {
            throw new RuntimeException("Order quantity must be greater than zero");
        }

        ProductDto product = productClient.getProductById(order.getProductId());

        if (product == null) {
            throw new RuntimeException("Product not found");
        }

        if (product.getStockQuantity() < order.getQuantity()) {
            throw new RuntimeException("Insufficient stock for this product");
        }

        // Reduce product stock
        productClient.reduceStock(order.getProductId(), order.getQuantity());

        // Calculate total price
        double totalPrice = product.getPrice() * order.getQuantity();

        order.setTotalPrice(totalPrice);
        order.setStatus("PLACED");

        return orderRepository.save(order);
    }
    // Get all orders
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    // Get order by ID
    public Order getOrderById(Long id) {
        return orderRepository.findById(id).orElse(null);
    }

    // Delete an order
    public void deleteOrder(Long id) {
        orderRepository.deleteById(id);
    }
    
    
    
    public Order markOrderPaid(Long orderId) {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        order.setStatus("PAID");

        return orderRepository.save(order);
    }
}
