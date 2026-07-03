package com.petstay.backend.dto.request;

import lombok.*;

import java.time.LocalDate;
import java.util.List;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter

public class CreateListingDTO {

    private String petName;
    private String petDescription;
    private LocalDate startDate;
    private LocalDate endDate;
    private LocalDate createdDate;
    private String location;
    private boolean isActive;
    private boolean isClosed;
    private String image;

    private int ownerId;
    private int petTypeId;

    private String customBreed;

    private List<String> traits;

    private int breedId;
}
