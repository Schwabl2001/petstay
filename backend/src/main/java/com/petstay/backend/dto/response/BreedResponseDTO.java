package com.petstay.backend.dto.response;

import lombok.*;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class BreedResponseDTO {
    private int breedId;
    private String name;
}
