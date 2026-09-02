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

    // Thêm giá trị mặc định đằng sau dấu hai chấm (:)
    @Value("${partner.api-key:crs-partner-key-2026}")
    private String requiredApiKey;

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
        ServerHttpRequest request = exchange.getRequest();
        String path = request.getURI().getPath();

        // Chỉ kiểm tra API Key với các đường dẫn đối tác /api/public/**
        if (path != null && path.startsWith("/api/public/")) {
            String apiKeyHeader = request.getHeaders().getFirst("X-API-KEY");

            if (apiKeyHeader == null || !apiKeyHeader.equals(requiredApiKey)) {
                exchange.getResponse().setStatusCode(HttpStatus.FORBIDDEN);
                return exchange.getResponse().setComplete();
            }
        }

        return chain.filter(exchange);
    }

    @Override
    public int getOrder() {
        return 0;
    }
}