package com.petstay.backend.entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BookingRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int bookingRequestId;
    private LocalDate startDate;
    private LocalDate endDate;
    private LocalDateTime timestamp;

    @JsonProperty("isActive") //wegen Lombok boolean Problem hier nochmal Name zugewiesen
    private boolean isActive;

    @JsonProperty("isClosed") //wegen Lombok boolean Problem hier nochmal Name zugewiesen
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
