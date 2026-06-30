package com.petstay.backend.dto.securityDTO;

import lombok.*;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class LoginDTO {
    private String username;
    private String password;
}
