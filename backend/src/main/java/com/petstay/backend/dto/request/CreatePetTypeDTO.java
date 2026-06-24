package com.petstay.backend.dto.request;

import lombok.*;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter

public class CreatePetTypeDTO {

    private String type;
}
