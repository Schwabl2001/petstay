package com.petstay.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.util.List;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter

public class ListingResponseDTO {

    private int listingId;
    private String petName;
    private LocalDate startDate;
    private LocalDate endDate;
    private LocalDate createDate;
    private boolean active;
    private boolean closed;
    private String image;
    private UserResponseDTO owner;
    private PetTypeResponseDTO petType;
    private BreedResponseDTO breed;
    private String customBreed;
    private DistrictResponseDTO district;
    private List<TraitResponseDTO> traitList;


}
