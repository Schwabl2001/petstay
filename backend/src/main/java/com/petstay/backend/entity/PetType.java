package com.petstay.backend.entity;

import jakarta.persistence.*;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(name = "pet_types")
public class PetType {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int petTypeId;

    @Column(nullable = false, unique = true)
    private String type;

    //Listing → PetType
    @OneToMany(mappedBy = "petType")
    private List<Listing> listings;

    //PetType -> Breed
    @OneToMany(mappedBy = "petType", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Breed> breeds;

    @Builder.Default
    @OneToMany(mappedBy = "petType", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Trait> traits = new ArrayList<>();
}
