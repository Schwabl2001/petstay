package com.petstay.backend.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(name = "trait", uniqueConstraints = @UniqueConstraint(columnNames = {"name", "pet_type_id"}))
public class Trait {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int traitID;

    private String name;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "pet_type_id", nullable = false)
    private PetType petType;

}