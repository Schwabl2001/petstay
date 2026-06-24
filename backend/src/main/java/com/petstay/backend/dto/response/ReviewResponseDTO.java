package com.petstay.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter

public class ReviewResponseDTO {

    private int reviewId;
    private int stars;
    private String comment;
    private LocalDateTime timestamp;
    private UserResponseDTO author;
    private UserResponseDTO recipient;
}
