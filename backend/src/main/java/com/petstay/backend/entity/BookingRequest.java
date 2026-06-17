package com.petstay.backend.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BookingRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int bookingRequestId;
    private LocalDate startDate;
    private LocalDate endDate;
    private LocalDateTime timestamp;
    private boolean isActive;
    private boolean isClosed;


    // User ↔ BookingRequest
    @ManyToOne
    @JoinColumn(name = "sender_id")
    private User sender;

    //BookingRequest ↔ Listing
    @ManyToMany
    @JoinTable(
            name = "booking_request_listing",
            joinColumns = @JoinColumn(name = "booking_request_id"),
            inverseJoinColumns = @JoinColumn(name = "listing_id")
    )
    private List<Listing> listings;

    //BookingRequest → Message
    @OneToMany(mappedBy = "bookingRequest")
    private List<Message> messages;


}
