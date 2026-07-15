package com.petstay.backend.service;

import com.petstay.backend.dto.response.TraitResponseDTO;
import com.petstay.backend.entity.Trait;
import com.petstay.backend.repositories.PetTypeRepository;
import com.petstay.backend.repositories.TraitRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@RequiredArgsConstructor
@Service
public class TraitsService {

    private final TraitRepository traitRepository;
    private final PetTypeRepository petTypeRepository;


    public List<TraitResponseDTO> getAllTraits() {
        List<TraitResponseDTO> traitsList = new ArrayList<>();

        for (Trait trait : traitRepository.findAll()) {
            traitsList.add(convertTraitsToDto(trait));
        }
        return traitsList;
    }


    public List<TraitResponseDTO> getTraitsByPetType(int petTypeId) {
        List<TraitResponseDTO> traitList = new ArrayList<>();


        for (Trait trait : traitRepository.findByPetType_PetTypeId(petTypeId)) {
            traitList.add(convertTraitsToDto(trait));
        }
        return traitList;
    }

    public TraitResponseDTO convertTraitsToDto(Trait trait) {
        if (trait == null) {
            return null;
        }

        return TraitResponseDTO.builder()
                .traitID(trait.getTraitID())
                .name(trait.getName())
                .build();
    }
}
