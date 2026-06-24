package com.petstay.backend.dto.request;

import lombok.*;
import java.time.LocalDateTime;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter

public class CreateReviewDTO {

    private int stars;
    private String comment;
    private LocalDateTime timestamp;

    private int author_id;
    private int recipient_id;



}
