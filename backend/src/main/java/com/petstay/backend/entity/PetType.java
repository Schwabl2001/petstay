package com.petstay.backend.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class PetType {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int petTypeId;

    private String type;

    //Listing → PetType
    @OneToMany(mappedBy = "petType")
    private List<Listing> listings;

    //PetType -> Breed
    @OneToMany(mappedBy = "petType")
    private List<Breed> breeds;
}
