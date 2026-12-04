
package com.amazon.cart.cart.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.amazon.cart.cart.entity.CartItem;

public interface CartRepository extends JpaRepository<CartItem, Long> {


    List<CartItem> findByUserId(Long userId);

    CartItem findByUserIdAndProductId(Long userId, Long productId);
}
