package com.petstay.backend.dto.request;

import lombok.*;

import java.time.LocalDateTime;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter

public class CreateMessageDTO {

    private String text;
    private LocalDateTime timestamp;
    private boolean readStatus;

    private int booking_request_id;

}
