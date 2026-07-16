package com.petstay.backend.controller;


import com.petstay.backend.dto.response.DistrictResponseDTO;
import com.petstay.backend.service.DistrictService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/district")
public class DistrictController {

    private final DistrictService districtService;

    @GetMapping
    ResponseEntity<List<DistrictResponseDTO>> getAllDistricts() {
       return ResponseEntity.ok(districtService.getAllDistricts());

    }
}
