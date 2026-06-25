package com.petstay.backend.controller;

import com.petstay.backend.dto.request.CreateListingDTO;
import com.petstay.backend.dto.response.ListingResponseDTO;
import com.petstay.backend.service.ListingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequiredArgsConstructor
@RestController
@RequestMapping("api/listing")
@CrossOrigin(origins = "http://localhost:5173")
public class ListingController {

    private final ListingService listingService;


    @PostMapping
    public ResponseEntity<ListingResponseDTO> createListing(@RequestBody CreateListingDTO createListingDTO) {
        return new ResponseEntity<>(listingService.createListing(createListingDTO), HttpStatus.CREATED);
    }

    @GetMapping("{listingId}")
    public ResponseEntity<ListingResponseDTO> getListing(@PathVariable int listingId) {
        return new ResponseEntity<>(listingService.getListing(listingId), HttpStatus.OK);
    }

    @GetMapping
    public ResponseEntity<List<ListingResponseDTO>> getAllListings() {
        return new ResponseEntity<>(listingService.getAllListings(), HttpStatus.OK);
    }

    @PutMapping("{listingId}")
    public ResponseEntity<ListingResponseDTO> updateListing(@PathVariable int listingId, @RequestBody CreateListingDTO createListingDTO) {
        return new ResponseEntity<>(listingService.updateListing(listingId, createListingDTO), HttpStatus.OK);
    }

    @DeleteMapping("{listingId}")
    public ResponseEntity<String> deleteListing(@PathVariable int listingId) {
        listingService.deleteListing(listingId);
        return ResponseEntity.ok("Listing erfolgreich gelöscht");
    }
}

