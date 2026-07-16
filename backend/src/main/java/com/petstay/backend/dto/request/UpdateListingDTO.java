package com.petstay.backend.dto.request;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.*;

import java.time.LocalDate;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UpdateListingDTO {

    private String petName;
    private int ownerId;
    private int petTypeId;
    private Integer breedId;

    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate startDate;

    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate endDate;

    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate createdDate;

    private Integer districtId;


    private boolean active;
    private boolean closed;

    private String image;
    private String customBreed;
    private List<String> traits;
}
