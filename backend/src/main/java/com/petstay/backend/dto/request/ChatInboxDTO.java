package com.petstay.backend.dto.request;


import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class ChatInboxDTO {
    private int bookingRequestId;
    private int partnerId;
    private String partnerName; 
    private String lastMessage;
}