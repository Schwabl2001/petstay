package com.petstay.backend.entity;

import jakarta.persistence.*;
import lombok.*;

import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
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
