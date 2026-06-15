package com.petstay.backend.entity;

@Entity
public class Review {
    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    private int stars;
    private String comment;
    private LocalDateTime timestamp;

}
