package com.petstay.backend.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "messages")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Message {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int messageId;

    private int senderId;
    private int recipientId;

    private String text;
    private LocalDateTime timestamp;

    @Builder.Default
    private boolean readStatus = false;



    // BookingRequest → Message
    @ManyToOne
    @JoinColumn(name = "booking_request_id")
    private BookingRequest bookingRequest;


    // Automatischer Zeitstempel
    @PrePersist
    protected void onCreate() {
        if (this.timestamp == null) {
            this.timestamp = LocalDateTime.now();
        }
    }
}