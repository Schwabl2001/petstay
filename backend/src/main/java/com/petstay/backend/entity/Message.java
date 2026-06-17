package com.petstay.backend.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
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
