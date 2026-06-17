package com.petstay.backend.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Listing {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int listingId;

    private LocalDate startDate;
    private LocalDate endDate;
    private LocalDate createdDate;
    private String location;
    private boolean isActive;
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
