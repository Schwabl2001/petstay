package com.petstay.backend.dto.securityDTO;

import com.petstay.backend.enums.UserRole;
import lombok.*;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class AuthDTO {

    private String token;
    private int userId;
    private String username;
    private String email;
    private UserRole userRole;

    private String firstName;
    private String lastName;
    private String profilePicture;
}