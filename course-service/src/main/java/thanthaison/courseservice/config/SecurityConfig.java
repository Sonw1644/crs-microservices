package thanthaison.courseservice.config;

import thanthaison.courseservice.security.JwtAuthFilter;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthFilter jwtAuthFilter;

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                .csrf(csrf -> csrf.disable())
                .sessionManagement(sm -> sm.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth
                        // 1. Cho phép truy cập nội bộ từ registration-service
                        .requestMatchers("/internal/**").permitAll()

                        // 2. Cho phép xem danh sách & chi tiết môn học tự do (GET /courses và GET /courses/**)
                        .requestMatchers(HttpMethod.GET, "/courses", "/courses/**").permitAll()

                        // 3. Chỉ ADMIN mới được Thêm / Sửa / Xóa môn học (chấp nhận cả ADMIN lẫn ROLE_ADMIN)
                        .requestMatchers(HttpMethod.POST, "/courses", "/courses/**").hasAnyAuthority("ADMIN", "ROLE_ADMIN")
                        .requestMatchers(HttpMethod.PUT, "/courses", "/courses/**").hasAnyAuthority("ADMIN", "ROLE_ADMIN")
                        .requestMatchers(HttpMethod.DELETE, "/courses", "/courses/**").hasAnyAuthority("ADMIN", "ROLE_ADMIN")

                        // 4. Các request còn lại bắt buộc đăng nhập
                        .anyRequest().authenticated()
                )
                .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}