package com.petstay.backend.entity;

@Entity
public class Listing {
    
    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    private LocalDate startDate;
    private LocalDate endDate;
    private LocalDate createdDate;
    private String location;
    private boolean isActive;
    private boolean isClosed;
    private String image;
}
