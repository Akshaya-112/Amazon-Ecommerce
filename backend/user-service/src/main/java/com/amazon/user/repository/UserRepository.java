package com.amazon.user.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.amazon.user.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {

}