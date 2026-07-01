package com.petstay.backend.dto.request;

import lombok.*;
import java.time.LocalDateTime;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter

public class CreateReviewDTO {

    private int authorId;
    private int recipientId;
    private int rating;
    private String comment;



}
