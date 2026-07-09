package com.petstay.backend.dto.request;


import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
public class ChatInboxDTO {
    private int bookingRequestId;
    private String bookingStatus;

    private int partnerId;
    private String partnerName;
    private String partnerAvatarUrl;

    private int listingId;
    private String listingTitle;
    private String listingImageUrl;
    private boolean listingActive;
    private boolean listingClosed;

    private String lastMessage;
    private LocalDateTime lastMessageTimestamp;
    private long unreadCount;
}