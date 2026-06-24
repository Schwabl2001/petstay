package com.petstay.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter

public class UserResponseDTO {

    private int userId;
    private String firstName;
    private String lastName;
    private String email;
    private String profilePicture;
    private String role;

}
