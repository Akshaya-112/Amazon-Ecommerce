package com.amazon.payment.payment_service.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.amazon.payment.payment_service.client.OrderClient;
import com.amazon.payment.payment_service.dto.OrderDto;
import com.amazon.payment.payment_service.entity.Payment;
import com.amazon.payment.payment_service.repository.PaymentRepository;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final OrderClient orderClient;

    public PaymentService(PaymentRepository paymentRepository,
                         OrderClient orderClient) {
        this.paymentRepository = paymentRepository;
        this.orderClient = orderClient;
    }

    public Payment makePayment(Payment payment) {

        OrderDto order = orderClient.getOrderById(payment.getOrderId());

        if (order == null) {
            throw new RuntimeException("Order not found");
        }

        if (!"PLACED".equals(order.getStatus())) {
            throw new RuntimeException("Order is not available for payment");
        }

        payment.setUserId(order.getUserId());
        payment.setAmount(order.getTotalPrice());
        payment.setPaymentStatus("SUCCESS");

        Payment savedPayment = paymentRepository.save(payment);

        orderClient.markOrderPaid(order.getId());

        return savedPayment;
    }

    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    public Payment getPaymentById(Long id) {
        return paymentRepository.findById(id).orElse(null);
    }
}