package com.petstay.backend.dto.securityDTO;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class LoginDTO {

    @NotBlank(message = "E-Mail darf nicht leer sein")
    private String email;

    @NotBlank(message = "Passwort darf nicht leer sein")
    private String password;
}