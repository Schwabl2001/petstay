package com.petstay.backend.controller;

import com.petstay.backend.dto.response.TraitResponseDTO;
import com.petstay.backend.service.TraitsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/trait")
public class TraitController {

    private final TraitsService traitService;

    @GetMapping
    public ResponseEntity<List<TraitResponseDTO>> getAllTraits() {
        return ResponseEntity.ok(traitService.getAllTraits());
    }

    @GetMapping("/pettype/{petTypeId}")
    public ResponseEntity<List<TraitResponseDTO>> getTraitsByPetType (@PathVariable int petTypeId) {
        return ResponseEntity.ok(traitService.getTraitsByPetType(petTypeId));
    }

}
