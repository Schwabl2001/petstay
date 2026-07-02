package com.petstay.backend.service;

import com.petstay.backend.dto.response.BreedResponseDTO;
import com.petstay.backend.dto.response.BreedResponseDTO;
import com.petstay.backend.dto.response.PetTypeWithBreedsDTO;
import com.petstay.backend.repositories.PetTypeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PetMetadataService {

    private final PetTypeRepository petTypeRepository;

    public List<PetTypeWithBreedsDTO> getAllPetTypesWithBreeds() {
        return petTypeRepository.findAll().stream().map(petType -> {
            List<BreedResponseDTO> breedDTOs = petType.getBreeds().stream()
                    .map(breed -> new BreedResponseDTO(breed.getBreedId(), breed.getName()))
                    .collect(Collectors.toList());

            return new PetTypeWithBreedsDTO(petType.getPetTypeId(), petType.getType(), breedDTOs);
        }).collect(Collectors.toList());
    }
}