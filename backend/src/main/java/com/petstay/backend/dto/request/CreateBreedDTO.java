package com.petstay.backend.dto.request;

import lombok.*;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter

public class CreateBreedDTO {
    private String name;

    private int pet_type_id;

}
