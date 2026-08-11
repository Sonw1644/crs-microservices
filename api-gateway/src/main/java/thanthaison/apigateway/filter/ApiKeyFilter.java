package thanthaison.apigateway.filter;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.core.Ordered;
import org.springframework.http.HttpStatus;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

@Component
public class ApiKeyFilter implements GlobalFilter, Ordered {

    // Giá trị mặc định nếu ứng dụng thiếu thuộc tính partner.api-key trong application.yml
    @Value("${partner.api-key:crs-partner-key-2026}")
    private String validApiKey;

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
        ServerHttpRequest request = exchange.getRequest();
        String path = request.getURI().getPath();

        // Chỉ áp dụng lọc API Key cho các route dành cho đối tác /api/public/courses
        if (path == null || !path.startsWith("/api/public/courses")) {
            return chain.filter(exchange);
        }

        String apiKey = request.getHeaders().getFirst("X-API-KEY");

        // Kiểm tra X-API-KEY từ Header có khớp với hằng số partner key không
        if (apiKey == null || !validApiKey.equals(apiKey)) {
            exchange.getResponse().setStatusCode(HttpStatus.FORBIDDEN); // 403 Forbidden
            return exchange.getResponse().setComplete();
        }

        return chain.filter(exchange);
    }

    @Override
    public int getOrder() {
        return -2; // Chạy trước AuthHeaderFilter (order = -1) cho riêng route này
    }
}