package com.petstay.backend.controller;

import com.petstay.backend.dto.securityDTO.AuthDTO;
import com.petstay.backend.dto.securityDTO.LoginDTO;
import com.petstay.backend.dto.securityDTO.RegisterDTO;
import com.petstay.backend.entity.User;
import com.petstay.backend.exceptions.UserAlreadyExistsException;
import com.petstay.backend.service.TokenService;
import com.petstay.backend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserService userService;
    private final TokenService tokenService;
    private final AuthenticationManager authenticationManager;

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginDTO loginDTO) {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            loginDTO.getEmail(),
                            loginDTO.getPassword()
                    )
            );

            User user = userService.getUserByUsernameOrEmail(loginDTO);

            String token = tokenService.generateToken(user);

            AuthDTO authDTO = AuthDTO.builder()
                    .token(token)
                    .userId(user.getUserId())
                    .username(user.getUsername())
                    .email(user.getEmail())
                    .userRole(user.getUserRole())
                    .firstName(user.getFirstName())
                    .lastName(user.getLastName())
                    .profilePicture(user.getProfilePicture())
                    .build();

            return new ResponseEntity<>(authDTO, HttpStatus.OK);

        } catch (DisabledException e) {
            return new ResponseEntity<>("Dieses Konto wurde gesperrt.", HttpStatus.FORBIDDEN);
        } catch (BadCredentialsException | UsernameNotFoundException e) {
            return new ResponseEntity<>("Ungültige Anmeldedaten.", HttpStatus.UNAUTHORIZED);
        } catch (Exception e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody RegisterDTO registerDTO) {
        try {
            AuthDTO authDTO = userService.register(registerDTO);
            return new ResponseEntity<>(authDTO, HttpStatus.CREATED);

        } catch (UserAlreadyExistsException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.CONFLICT);
        } catch (Exception e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }


    @GetMapping("/me")
    public ResponseEntity<?> me(@AuthenticationPrincipal User user) {
        if (user == null) {
            return new ResponseEntity<>(HttpStatus.UNAUTHORIZED);
        }

        AuthDTO authDTO = AuthDTO.builder()
                .userId(user.getUserId())
                .username(user.getUsername())
                .email(user.getEmail())
                .userRole(user.getUserRole())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .profilePicture(user.getProfilePicture())
                .build();

        return ResponseEntity.ok(authDTO);
    }
}