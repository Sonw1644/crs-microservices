package thanthaison.authservice.service;

import thanthaison.authservice.dto.LoginRequestDTO;
import thanthaison.authservice.dto.LoginResponseDTO;
import thanthaison.authservice.entity.User;
import thanthaison.authservice.exception.InvalidCredentialsException;
import thanthaison.authservice.repository.UserRepository;
import thanthaison.authservice.security.JwtUtil;

import lombok.RequiredArgsConstructor;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public LoginResponseDTO login(LoginRequestDTO dto) {

        User user = userRepository
                .findByUsername(dto.getUsername())
                .orElseThrow(() ->
                        new InvalidCredentialsException(
                                "Sai username hoac password"
                        )
                );

        if (!passwordEncoder.matches(dto.getPassword(), user.getPassword())) {
            throw new InvalidCredentialsException(
                    "Sai username hoac password"
            );
        }

        // Tạo JWT Token có kèm userId, username và role
        String token = jwtUtil.generateToken(user.getId(), user.getUsername(), user.getRole());

        // Trả về DTO chứa đầy đủ thông tin cho Frontend
        return new LoginResponseDTO(user.getId(), token, user.getUsername(), user.getRole());
    }
}
