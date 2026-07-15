package com.petstay.backend.dto.request;

import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder

public class DistrictDTO {

    private int districtId;
    private int number;
    private String name;


}
