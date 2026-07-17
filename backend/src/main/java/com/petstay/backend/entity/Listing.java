package com.petstay.backend.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(name = "listings")
public class Listing {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int listingId;

    @Column(nullable = false)
    private String petName;
    @Column(nullable = false)
    private LocalDate startDate;

    @Column(nullable = false)
    private LocalDate endDate;

    @Column(nullable = false)
    private LocalDate createdDate;

    @Column(nullable = false)
    private boolean active;

    @Column(nullable = false)
    private boolean closed;

    @Column(name = "image_url")
    private String image;

    @Column(length = 255)
    private String customBreed;



    // BookingRequest ↔ Listing
    @OneToMany(mappedBy = "listing", cascade = CascadeType.REMOVE, fetch = FetchType.LAZY)
    private List<BookingRequest> bookingRequests;

    // User → Listing
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "owner_id", nullable = false)
    private User owner;

    // Listing → PetType
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "pet_type_id", nullable = false)
    private PetType petType;

    @ManyToMany
    @JoinTable(
            name = "listing_traits",
    joinColumns = @JoinColumn(name = "listing_id"),
    inverseJoinColumns = @JoinColumn(name = "trait_id")
    )
    private List<Trait> traitList = new ArrayList<>();


/*
    // Eigenschaften des Tieres
    @ElementCollection(fetch = FetchType.LAZY)
    @CollectionTable(name = "listing_traits", joinColumns = @JoinColumn(name = "listing_id"))
    @Column(name = "trait")
    private List<String> traits;
*/

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "breed_id", nullable = true)
    private Breed breed;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "district_id", nullable = false)
    private District district;

}