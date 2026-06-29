package com.petstay.backend.controller;

import com.petstay.backend.dto.request.CreatePetTypeDTO;
import com.petstay.backend.dto.response.PetTypeResponseDTO;
import com.petstay.backend.service.PetTypeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequiredArgsConstructor


@RestController
@RequestMapping("api/pettype")
@CrossOrigin(origins = "http://localhost:5173")
public class PetTypeController {

    private final PetTypeService petTypeService;


    @PostMapping
    //@PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<PetTypeResponseDTO> createPetType(@RequestBody CreatePetTypeDTO createPetTypeDTO) {
        return new ResponseEntity<>(petTypeService.createPetType(createPetTypeDTO), HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<PetTypeResponseDTO>> getAllPetTypes() {
        return new ResponseEntity<>(petTypeService.getAllPetTypes(), HttpStatus.OK);
    }

    @DeleteMapping("{petTypeId}")
    //@PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> deletePetType(@PathVariable int petTypeId) {
        petTypeService.deletePetType(petTypeId);
        return ResponseEntity.ok("PetType erfolgreich gelöscht");
    }
}
