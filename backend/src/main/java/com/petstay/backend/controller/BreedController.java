package com.petstay.backend.controller;

import com.petstay.backend.dto.response.BreedResponseDTO;
import com.petstay.backend.service.BreedService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/breed")
@RequiredArgsConstructor
public class BreedController {

    private final BreedService breedService;

    @GetMapping
    public ResponseEntity<List<BreedResponseDTO>> getAllBreeds() {
        return ResponseEntity.ok(breedService.getAllBreeds());
    }

    @GetMapping("/pettype/{petTypeId}")
    public ResponseEntity<List<BreedResponseDTO>> getBreedsByPetType(@PathVariable int petTypeId) {
        return ResponseEntity.ok(breedService.getBreedsByPetType(petTypeId));
    }
}