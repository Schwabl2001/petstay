package com.petstay.backend.service;

import com.petstay.backend.dto.request.CreatePetTypeDTO;
import com.petstay.backend.dto.response.PetTypeResponseDTO;
import com.petstay.backend.entity.PetType;
import com.petstay.backend.repositories.PetTypeRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@AllArgsConstructor


@Service
public class PetTypeService {

    private final PetTypeRepository petTypeRepository;


    public PetTypeResponseDTO createPetType(CreatePetTypeDTO dto) {
        PetType petType = PetType.builder()
                .type(dto.getType())
                .build();

        return convertPetTypeToDto(petTypeRepository.save(petType));
    }


    public List<PetTypeResponseDTO> getAllPetTypes() {
        return petTypeRepository.findAll()
                .stream()
                .map(this::convertPetTypeToDto)
                .toList();
    }


    public void deletePetType(int petTypeId) {
        petTypeRepository.findById(petTypeId)
                .orElseThrow(() -> new EntityNotFoundException("PetType nicht gefunden"));

        petTypeRepository.deleteById(petTypeId);
    }


    private PetTypeResponseDTO convertPetTypeToDto(PetType petType) {
        return new PetTypeResponseDTO(
                petType.getPetTypeId(),
                petType.getType()
        );
    }
}
