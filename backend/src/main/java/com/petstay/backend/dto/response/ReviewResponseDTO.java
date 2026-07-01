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
    private int authorId;
    private String authorName; //Frontend
    private int recipientId;
    private int rating;
    private String comment;
    private LocalDateTime timestamp;
}
