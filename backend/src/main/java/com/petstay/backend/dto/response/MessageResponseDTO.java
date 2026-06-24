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

public class MessageResponseDTO {

    private int messageId;
    private String text;
    private LocalDateTime timestamp;
    private boolean readStatus;
    private int bookingRequestId;
}
