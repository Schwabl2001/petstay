package com.petstay.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
public class MessageDTO {
    private int messageId;
    private int senderId;
    private int recipientId;
    private String text;
    private LocalDateTime timestamp;
    private boolean readStatus;
    private int bookingRequestId;
}
