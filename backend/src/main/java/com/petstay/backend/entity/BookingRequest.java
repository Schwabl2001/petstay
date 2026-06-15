package com.petstay.backend.entity;

import java.time.LocalDateTime;

@Entity
public class BookingRequest {
    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    private LocalDate startDate;
    private LocalDate endDate;
    private LocalDateTime timestamp;
    private boolean isActive;
    private boolean isClosed;
    //TEst
}
