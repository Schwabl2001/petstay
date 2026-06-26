package com.petstay.backend.service;

import com.petstay.backend.dto.request.CreateBreedDTO;
import com.petstay.backend.dto.response.BreedResponseDTO;
import com.petstay.backend.entity.Breed;
import com.petstay.backend.entity.PetType;
import com.petstay.backend.repositories.BreedRepository;
import com.petstay.backend.repositories.PetTypeRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@AllArgsConstructor

@Service
public class BreedService {

    private final BreedRepository breedRepository;
    private final PetTypeRepository petTypeRepository;

    public BreedResponseDTO createBreed(CreateBreedDTO dto) {
        PetType petType = petTypeRepository.findById(dto.getPetTypeId())
                .orElseThrow(() -> new EntityNotFoundException("PetType nicht gefunden"));

        Breed breed = Breed.builder()
                .name(dto.getName())
                .petType(petType)
                .build();

        return convertBreedToDto(breedRepository.save(breed));
    }

    public List<BreedResponseDTO> getAllBreeds() {
        return breedRepository.findAll()
                .stream()
                .map(this::convertBreedToDto)
                .toList();
    }

    public void deleteBreed(int breedId) {
        breedRepository.findById(breedId)
                .orElseThrow(() -> new EntityNotFoundException("Breed nicht gefunden"));
        breedRepository.deleteById(breedId);
    }

    private BreedResponseDTO convertBreedToDto(Breed breed) {
        return new BreedResponseDTO(
                breed.getBreedId(),
                breed.getName()
        );
    }
}