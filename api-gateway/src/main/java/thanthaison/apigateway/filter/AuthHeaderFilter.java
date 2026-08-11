package thanthaison.apigateway.filter;

import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.core.Ordered;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

import java.util.List;

@Component
public class AuthHeaderFilter implements GlobalFilter, Ordered {

    // Các đường dẫn PUBLIC không cần Header Authorization
    private static final List<String> OPEN_PATHS = List.of(
            "/api/auth/login",
            "/api/public/courses"
    );

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
        ServerHttpRequest request = exchange.getRequest();
        String path = request.getURI().getPath();

        // An toàn chống NullPointerException nếu path rỗng
        if (path == null) {
            path = "";
        }

        // 1. Kiểm tra nếu path thuộc danh sách OPEN_PATHS
        final String finalPath = path;
        boolean isOpen = OPEN_PATHS.stream().anyMatch(finalPath::startsWith);

        // 2. GET /api/courses hoặc GET /api/courses/** là public (xem danh sách/chi tiết không cần token)
        boolean isPublicCourseRead = path.startsWith("/api/courses") &&
                HttpMethod.GET.equals(request.getMethod());

        if (isOpen || isPublicCourseRead) {
            return chain.filter(exchange);
        }

        // 3. Kiểm tra Header Authorization có tồn tại, không rỗng và đúng định dạng "Bearer ..."
        String authHeader = request.getHeaders().getFirst("Authorization");
        if (authHeader == null || authHeader.isBlank() || !authHeader.startsWith("Bearer ")) {
            exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED); // 401 Unauthorized
            return exchange.getResponse().setComplete();
        }

        return chain.filter(exchange);
    }

    @Override
    public int getOrder() {
        return -1; // Chạy sớm (order = -1), trước khi request được định tuyến đi các service
    }
}