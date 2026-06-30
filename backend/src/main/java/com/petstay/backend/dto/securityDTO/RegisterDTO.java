package com.petstay.backend.dto.securityDTO;

import lombok.*;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class RegisterDTO {

    private String username;
    private String firstName;
    private String lastName;
    private String email;
    private String password;
}
