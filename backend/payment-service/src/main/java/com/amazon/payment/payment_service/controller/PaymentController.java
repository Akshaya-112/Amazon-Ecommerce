package com.amazon.payment.payment_service.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.amazon.payment.payment_service.entity.Payment;
import com.amazon.payment.payment_service.service.PaymentService;

@RestController
@RequestMapping("/payments")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @PostMapping("/{orderId}")
   public Payment makePayment(
            @PathVariable Long orderId,
            @RequestParam String paymentMethod) {

        Payment payment = new Payment();

        payment.setOrderId(orderId);
        payment.setPaymentMethod(paymentMethod);

        return paymentService.makePayment(payment);
    }

    @GetMapping
    public List<Payment> getAllPayments() {
        return paymentService.getAllPayments();
    }

    @GetMapping("/{id}")
    public Payment getPaymentById(@PathVariable Long id) {
        return paymentService.getPaymentById(id);
    }
}