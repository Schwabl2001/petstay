package com.petstay.backend.dto.response;

import com.petstay.backend.enums.UserRole;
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
    private String username;
    private String profilePicture;
    private UserRole userRole;
    private boolean enabled;
    private int reviewCount;
    private double averageRating;
}