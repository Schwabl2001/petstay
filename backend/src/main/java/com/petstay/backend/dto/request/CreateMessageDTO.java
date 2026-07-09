package com.petstay.backend.dto.request;

import lombok.*;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class CreateMessageDTO {

    private int senderId;
    private int recipientId;
    private String text;
    private boolean readStatus;
    private int bookingRequestId;
}