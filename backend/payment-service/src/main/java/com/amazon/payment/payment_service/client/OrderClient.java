package com.amazon.payment.payment_service.client;

import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import com.amazon.payment.payment_service.dto.OrderDto;

@Component
public class OrderClient {

    private final RestClient restClient;

    public OrderClient(RestClient.Builder restClientBuilder) {
        this.restClient = restClientBuilder.build();
    }

    public OrderDto getOrderById(Long orderId) {

        return restClient.get()
                .uri("http://order-service/orders/{id}", orderId)
                .retrieve()
                .body(OrderDto.class);
    }
    public void markOrderPaid(Long orderId) {

        restClient.put()
                .uri("http://order-service/orders/{id}/pay", orderId)
                .retrieve()
                .body(String.class);
    }
}