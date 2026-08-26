package thanthaison.authservice.controller;

import thanthaison.authservice.dto.LoginRequestDTO;
import thanthaison.authservice.dto.LoginResponseDTO;
import thanthaison.authservice.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth") // BẮT BUỘC KHAI BÁO LÀ /auth (không để /api/auth)
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/login")
    public LoginResponseDTO login(@Valid @RequestBody LoginRequestDTO dto) {
        return authService.login(dto);
    }
}