package thanthaison.registrationservice.controller;
import java.util.List;
import org.springframework.security.core.Authentication;

import thanthaison.registrationservice.dto.RegistrationRequestDTO;
import thanthaison.registrationservice.entity.Registration;
import thanthaison.registrationservice.service.RegistrationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/registrations")
@RequiredArgsConstructor
public class RegistrationController {
    private final RegistrationService registrationService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Registration register(@Valid @RequestBody RegistrationRequestDTO dto) {
        return registrationService.register(dto);
    }


    @GetMapping("/my")
    public List<Registration> getMyRegistrations(Authentication authentication) {
        Long studentId = (Long) authentication.getCredentials(); // Lấy trực tiếp từ Token đã xác thực
        return registrationService.getMyRegistrations(studentId);
    }
    @DeleteMapping("/{id}")

    public void cancel(@PathVariable Long id) {
        registrationService.cancel(id);
    }


}