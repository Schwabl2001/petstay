package com.petstay.backend.entity;

@Entity
public class Breed {
    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    private String name;
}
