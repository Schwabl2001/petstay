package com.petstay.backend.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Message {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int messageId;

    private String text;
    private LocalDateTime timestamp;
    private boolean readStatus;

    //BookingRequest → Message
    @ManyToOne
    @JoinColumn(name = "booking_request_id")
    private BookingRequest bookingRequest;

}
