package com.petstay.backend.dto.request;

import lombok.*;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter

public class CreateUserDTO {

    private String firstName;
    private String lastName;
    private String email;
    private String password;
    private String profilePicture;
    private String role;
}
