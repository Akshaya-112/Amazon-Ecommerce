
package com.amazon.user.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import com.amazon.user.dto.LoginRequest;
import com.amazon.user.dto.LoginResponse;
import com.amazon.user.entity.User;
import com.amazon.user.repository.UserRepository;

@Service
public class UserService {

    private final UserRepository userRepository;

    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // Register customer
    public User saveUser(User user) {

        if (user.getEmail() == null || user.getEmail().isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Email is required");
        }

        if (user.getPassword() == null || user.getPassword().isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Password is required");
        }

        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "Email is already registered");
        }

        // Encrypt password before saving
        user.setPassword(passwordEncoder.encode(user.getPassword()));

        // Every new customer starts as ACTIVE
        user.setStatus("ACTIVE");

        return userRepository.save(user);
    }

    // Get all customers
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // Get customer by ID
    public User getUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Customer not found"));
    }

    // Delete customer
    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }

    // Block customer
    public User blockCustomer(Long id) {
        User user = getUserById(id);
        user.setStatus("BLOCKED");
        return userRepository.save(user);
    }

    // Unblock customer
    public User unblockCustomer(Long id) {
        User user = getUserById(id);
        user.setStatus("ACTIVE");
        return userRepository.save(user);
    }
 // Customer Login
    public LoginResponse login(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.UNAUTHORIZED,
                                "Invalid email or password"));

        if (!passwordEncoder.matches(
                request.getPassword(), user.getPassword())) {

            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Invalid email or password");
        }

        if ("BLOCKED".equals(user.getStatus())) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Your account is blocked");
        }

        return new LoginResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getStatus(),
                "Login successful"
        );
    }
}
