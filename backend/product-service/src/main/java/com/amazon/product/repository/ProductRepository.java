package com.amazon.product.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.amazon.product.entity.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {

}