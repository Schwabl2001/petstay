package com.petstay.backend.dto.response;

import lombok.*;

import java.util.List;


@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class PetTypeWithBreedsDTO {
    private int petTypeId;
    private String type;
    private List<BreedResponseDTO> breeds;
}
