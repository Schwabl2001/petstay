package com.petstay.backend.entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Listing {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int listingId;

    private LocalDate startDate;
    private LocalDate endDate;
    private LocalDate createdDate;
    private String location;

    @JsonProperty("isActive")
    private boolean isActive;

    @JsonProperty("isClosed")
    private boolean isClosed;
    private String image;

    //BookingRequest ↔ Listing
    @ManyToMany(mappedBy = "listings")
    private List<BookingRequest> bookingRequests;

    //User → Listing
    @ManyToOne
    @JoinColumn(name = "owner_id")
    private User owner;

    //Listing → PetType
    @ManyToOne
    @JoinColumn(name = "pet_type_id")
    private PetType petType;
}
