package com.petstay.backend.controller;


import com.petstay.backend.dto.request.CreateBreedDTO;
import com.petstay.backend.dto.response.BreedResponseDTO;
import com.petstay.backend.service.BreedService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequiredArgsConstructor

@RestController
@RequestMapping("api/breed")
@CrossOrigin(origins = "http://localhost:5173")
public class BreedController {

    private final BreedService breedService;

    @PostMapping
    public ResponseEntity<BreedResponseDTO> createBreed(@RequestBody CreateBreedDTO createBreedDTO) {
        return new ResponseEntity<>(breedService.createBreed(createBreedDTO), HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<BreedResponseDTO>> getAllBreeds() {
        return new ResponseEntity<>(breedService.getAllBreeds(), HttpStatus.OK);
    }

    @DeleteMapping("{breedId}")
    public ResponseEntity<String> deleteBreed(@PathVariable int breedId) {
        breedService.deleteBreed(breedId);
        return ResponseEntity.ok("Breed erfolgreich gelöscht");
    }
}