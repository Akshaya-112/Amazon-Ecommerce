package com.amazon.cart.cart.service;

import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import com.amazon.cart.cart.dto.CreateOrderRequest;

@Component
public class OrderServiceClient {

    private final RestClient restClient;

    public OrderServiceClient(RestClient.Builder restClientBuilder) {
        this.restClient = restClientBuilder.build();
    }

    public String placeOrder(CreateOrderRequest request) {

        return restClient.post()
                .uri("http://order-service/orders")
                .body(request)
                .retrieve()
                .body(String.class);
    }
}