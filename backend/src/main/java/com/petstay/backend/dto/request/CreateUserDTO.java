package com.petstay.backend.dto.request;

import com.petstay.backend.enums.UserRole;
import lombok.*;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter

public class CreateUserDTO {

    private String username;
    private String firstName;
    private String lastName;
    private String email;
    private String password;
    private String profilePicture;

    private UserRole userRole;
}
