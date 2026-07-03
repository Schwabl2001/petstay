package com.petstay.backend.entity;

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

    private String petName;
    private String petDescription;
    private LocalDate startDate;
    private LocalDate endDate;
    private LocalDate createdDate;
    private String location;
    private boolean isActive;
    private boolean isClosed;
    private String image;

    @Column(length = 255)
    private String customBreed;

    //BookingRequest ↔ Listing
    @ManyToMany(mappedBy = "listing")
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
