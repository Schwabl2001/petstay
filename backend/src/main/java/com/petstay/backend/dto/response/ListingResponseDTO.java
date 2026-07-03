package com.petstay.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter

public class ListingResponseDTO {

    private int listingId;
    private String petName;
    private String petDescription;
    private LocalDate startDate;
    private LocalDate endDate;
    private LocalDate createDate;
    private String location;
    private boolean isActive;
    private boolean isClosed;
    private String image;
    private UserResponseDTO owner;
    private PetTypeResponseDTO petType;

}
