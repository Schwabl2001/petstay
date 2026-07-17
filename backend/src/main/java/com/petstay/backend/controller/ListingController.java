package com.petstay.backend.controller;

import com.petstay.backend.dto.request.CreateListingDTO;
import com.petstay.backend.dto.request.ListingStatusDTO;
import com.petstay.backend.dto.response.ListingResponseDTO;
import com.petstay.backend.service.ListingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/listings")
public class ListingController {

    private final ListingService listingService;

    @PostMapping
    public ResponseEntity<ListingResponseDTO> createListing(@RequestBody CreateListingDTO dto) {
        return new ResponseEntity<>(listingService.createListing(dto), HttpStatus.CREATED);
    }

    @GetMapping("/{listingId}")
    public ResponseEntity<ListingResponseDTO> getListing(@PathVariable int listingId) {
        return ResponseEntity.ok(listingService.getListing(listingId));
    }

    @GetMapping
    public ResponseEntity<List<ListingResponseDTO>> getAllListings() {
        return ResponseEntity.ok(listingService.getAllListings());
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<ListingResponseDTO>> getListingByUser(@PathVariable int userId) {
        return ResponseEntity.ok(listingService.geListingByUser(userId));

    }

    @PutMapping("/{listingId}")
    public ResponseEntity<ListingResponseDTO> updateListing(@PathVariable int listingId, @RequestBody CreateListingDTO dto) {
        return ResponseEntity.ok(listingService.updateListing(listingId, dto));
    }

    @DeleteMapping("/{listingId}")
    public ResponseEntity<String> deleteListing(@PathVariable int listingId) {
        listingService.deleteListing(listingId);
        return ResponseEntity.ok("Listing erfolgreich gelöscht");
    }

    @GetMapping("/filter")
    public ResponseEntity<List<ListingResponseDTO>> filterListings(
            @RequestParam(required = false) Integer petTypeId,
            @RequestParam(required = false) Integer breedId,
            @RequestParam(required = false) Integer districtId,
            @RequestParam(required = false) LocalDate startDate,
            @RequestParam(required = false) LocalDate endDate) {
        return ResponseEntity.ok(listingService.filterListings(petTypeId, breedId, districtId, startDate, endDate));
    }

    //Admin
    @PatchMapping("/{listingId}/status")
    public ResponseEntity<ListingResponseDTO> setStatus(@PathVariable int listingId, @RequestBody ListingStatusDTO dto) {
        return ResponseEntity.ok(listingService.setListingStatus(listingId, dto.isActive(), dto.isClosed()));
    }


    //Anzeige aktivieren/deaktivieren (User ändert Anzeigestatus)
    @PatchMapping("/{listingId}/toggle-active")
    public ResponseEntity<ListingResponseDTO> toggleActive(
            @PathVariable int listingId,
            @AuthenticationPrincipal UserDetails userDetails) {

        return ResponseEntity.ok(listingService.toggleActive(listingId, userDetails.getUsername()));
    }
    //Inactive Anzeigen ADMIN
    @GetMapping("/admin/all")
    public ResponseEntity<List<ListingResponseDTO>> getAllListingsForAdmin() {
        return ResponseEntity.ok(listingService.getAllListingsForAdmin());
    }

}