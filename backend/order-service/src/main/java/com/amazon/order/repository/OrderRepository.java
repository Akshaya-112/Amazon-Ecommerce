package com.amazon.order.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.amazon.order.entity.Order;

public interface OrderRepository extends JpaRepository<Order, Long> {

}
