package com.petstay.backend.dto.request;

import lombok.*;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class UpdateUserDTO {
    private String firstName;
    private String lastName;
    private String username;
    private String profilePicture;
}
