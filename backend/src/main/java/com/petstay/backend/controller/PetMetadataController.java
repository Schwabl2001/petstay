package com.petstay.backend.controller;

import com.petstay.backend.dto.response.PetTypeWithBreedsDTO;
import com.petstay.backend.service.PetMetadataService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/pets")
@RequiredArgsConstructor
public class PetMetadataController {

    private final PetMetadataService petMetadataService;

    @GetMapping("/types")
    public ResponseEntity<List<PetTypeWithBreedsDTO>> getPetTypesAndBreeds() {
        return ResponseEntity.ok(petMetadataService.getAllPetTypesWithBreeds());
    }
}