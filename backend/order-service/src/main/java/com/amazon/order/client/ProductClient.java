
package com.amazon.order.client;

import com.amazon.order.dto.ProductDto;
import org.springframework.cloud.client.discovery.DiscoveryClient;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class ProductClient {

    private final DiscoveryClient discoveryClient;
    private final RestClient.Builder restClientBuilder;

    public ProductClient(
            DiscoveryClient discoveryClient,
            RestClient.Builder restClientBuilder) {

        this.discoveryClient = discoveryClient;
        this.restClientBuilder = restClientBuilder;
    }

    // Get product details
    public ProductDto getProductById(Long productId) {

        String productServiceUrl = discoveryClient
                .getInstances("PRODUCT-SERVICE")
                .stream()
                .findFirst()
                .map(instance -> instance.getUri().toString())
                .orElseThrow(() ->
                        new RuntimeException("Product Service is not available"));

        return restClientBuilder
                .build()
                .get()
                .uri(productServiceUrl + "/products/" + productId)
                .retrieve()
                .body(ProductDto.class);
    }

    // Reduce product stock
    public void reduceStock(Long productId, int quantity) {

        String productServiceUrl = discoveryClient
                .getInstances("PRODUCT-SERVICE")
                .stream()
                .findFirst()
                .map(instance -> instance.getUri().toString())
                .orElseThrow(() ->
                        new RuntimeException("Product Service is not available"));

        restClientBuilder
                .build()
                .put()
                .uri(productServiceUrl + "/products/" + productId
                        + "/reduce-stock?quantity=" + quantity)
                .retrieve()
                .body(String.class);
    }

    // Restore product stock when an order is cancelled
    public void restoreStock(Long productId, int quantity) {

        String productServiceUrl = discoveryClient
                .getInstances("PRODUCT-SERVICE")
                .stream()
                .findFirst()
                .map(instance -> instance.getUri().toString())
                .orElseThrow(() ->
                        new RuntimeException("Product Service is not available"));

        restClientBuilder
                .build()
                .put()
                .uri(productServiceUrl + "/products/" + productId
                        + "/restore-stock?quantity=" + quantity)
                .retrieve()
                .body(ProductDto.class);
    }
}
