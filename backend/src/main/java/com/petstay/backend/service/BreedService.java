package com.petstay.backend.service;

import com.petstay.backend.dto.response.BreedResponseDTO;
import com.petstay.backend.entity.Breed;
import com.petstay.backend.repositories.BreedRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BreedService {

    private final BreedRepository breedRepository;

    public List<BreedResponseDTO> getAllBreeds() {
        return breedRepository.findAll().stream()
                .map(this::convertBreedToDto)
                .toList();
    }

    public List<BreedResponseDTO> getBreedsByPetType(int petTypeId) {
        return breedRepository.findByPetType_PetTypeId(petTypeId).stream()
                .map(this::convertBreedToDto)
                .toList();
    }

    private BreedResponseDTO convertBreedToDto(Breed breed) {
        if (breed == null) {
            return null;
        }
        return new BreedResponseDTO(
                breed.getBreedId(),
                breed.getName()
        );
    }
}