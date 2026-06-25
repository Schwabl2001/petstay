package com.petstay.backend.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/h2/**").permitAll() //H2 Datenbank erlauben
                        .anyRequest().permitAll()
                )
                .csrf(csrf -> csrf.disable())
                       // .ignoringRequestMatchers("/h2/**")  // CSRF deaktivieren für H2
              //  )
                .headers(headers -> headers
                        .frameOptions(frame -> frame.sameOrigin())  // iFrames erlauben
                );
        return http.build();
    }
}
