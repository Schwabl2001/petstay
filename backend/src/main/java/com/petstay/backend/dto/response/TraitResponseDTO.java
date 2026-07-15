package com.petstay.backend.dto.response;

import lombok.*;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class TraitResponseDTO {
    private int traitID;
    private String name;
}
