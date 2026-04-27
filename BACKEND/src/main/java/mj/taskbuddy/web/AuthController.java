package mj.taskbuddy.web;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import mj.taskbuddy.domain.User;
import mj.taskbuddy.dto.AuthResponse;
import mj.taskbuddy.dto.LoginRequest;
import mj.taskbuddy.dto.RegisterRequest;
import mj.taskbuddy.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserRepository userRepository;

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody RegisterRequest request) {
        if (userRepository.existsByEmail(request.email())) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("message", "User already exists"));
        }
        User saved = userRepository.save(request.toEntity());
        return ResponseEntity.status(HttpStatus.CREATED).body(AuthResponse.from(saved));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest request) {
        Optional<User> user = userRepository.findByEmail(request.email());

        if (user.isEmpty() || !user.get().getPassword().equals(request.password())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", "Invalid credentials"));
        }
        return ResponseEntity.ok(AuthResponse.from(user.get()));
    }
}
