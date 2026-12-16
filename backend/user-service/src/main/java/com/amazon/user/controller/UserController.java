
package com.amazon.user.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;
import com.amazon.user.dto.LoginRequest;
import com.amazon.user.dto.LoginResponse;
import com.amazon.user.entity.User;
import com.amazon.user.service.UserService;

@RestController
@RequestMapping("/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // Register customer
    @PostMapping
    public User createUser(@RequestBody User user) {
        return userService.saveUser(user);
    }

    // Get all customers
    @GetMapping
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }

    // Get customer by ID
    @GetMapping("/{id}")
    public User getUserById(@PathVariable Long id) {
        return userService.getUserById(id);
    }

    // Delete customer
    @DeleteMapping("/{id}")
    public void deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
    }

    // Block customer
    @PutMapping("/{id}/block")
    public User blockCustomer(@PathVariable Long id) {
        return userService.blockCustomer(id);
    }

    // Unblock customer
    @PutMapping("/{id}/unblock")
    public User unblockCustomer(@PathVariable Long id) {
        return userService.unblockCustomer(id);
    }
 // Customer Login
    @PostMapping("/login")
    public LoginResponse login(@RequestBody LoginRequest request) {
        return userService.login(request);
    }
}
