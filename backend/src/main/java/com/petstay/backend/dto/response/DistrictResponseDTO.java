package com.petstay.backend.dto.response;

import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder

public class DistrictResponseDTO {

    private int districtId;
    private int number;
    private String name;
}
