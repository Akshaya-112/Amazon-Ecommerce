package com.amazon.payment.payment_service.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.amazon.payment.payment_service.entity.Payment;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
}