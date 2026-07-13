package com.petstay.backend.config;

import com.petstay.backend.entity.User;
import com.petstay.backend.enums.UserRole;
import com.petstay.backend.repositories.UserCrudRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;


@Configuration
@RequiredArgsConstructor
public class AdminSeeder {

    private final UserCrudRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${application.admin.email:admin@petstay.at}")
    private String adminEmail;

    @Value("${application.admin.username:admin}")
    private String adminUsername;

    @Value("${application.admin.password:changeMe123!}")
    private String adminPassword;

    @Bean
    public CommandLineRunner seedAdmin() {
        return args -> {
            boolean exists = userRepository.findByUsernameOrEmail(adminUsername, adminEmail).isPresent();
            if (exists) {
                return;
            }

            User admin = User.builder()
                    .username(adminUsername)
                    .email(adminEmail)
                    .password(passwordEncoder.encode(adminPassword))
                    .firstName("Admin")
                    .lastName("Petstay")
                    .userRole(UserRole.ADMIN)
                    .enabled(true)
                    .build();

            userRepository.save(admin);
            System.out.println("[AdminSeeder] Admin-User angelegt: " + adminEmail
                    + " / Username: " + adminUsername);
        };
    }
}
