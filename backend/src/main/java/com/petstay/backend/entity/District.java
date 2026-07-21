package com.petstay.backend.entity;

import jakarta.persistence.*;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder

@Entity
@Table(name = "district", uniqueConstraints = @UniqueConstraint(columnNames = "number"))
public class District {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int districtId;

    private int number;
    private String name;

    @OneToMany(mappedBy = "district")
    List<Listing> ListingList = new ArrayList<>();


}