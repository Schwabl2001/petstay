package com.petstay.backend.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Breed {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int breedId;

    private String name;

    //PetType -> Breed
    @ManyToOne
    @JoinColumn(name = "pet_type_id")
    private PetType petType;

}
