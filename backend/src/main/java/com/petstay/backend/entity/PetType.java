package com.petstay.backend.entity;

@Entity
public class PetType {

    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    private String type;
}
