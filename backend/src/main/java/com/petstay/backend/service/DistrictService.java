package com.petstay.backend.service;

import com.petstay.backend.dto.response.DistrictResponseDTO;
import com.petstay.backend.entity.District;
import com.petstay.backend.repositories.DistrictRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@RequiredArgsConstructor
@Service
public class DistrictService {

    private final DistrictRepository districtRepository;

    public List<DistrictResponseDTO> getAllDistricts() {
        List<DistrictResponseDTO> districtList = new ArrayList<>();

        for (District district : districtRepository.findAll()) {
            districtList.add(convertDistrictToDto(district));
        }

        return districtList;
    }

    public District findById(int districtId) {
        return districtRepository.findById(districtId)
                .orElseThrow(() -> new EntityNotFoundException("Bezirk nicht gefunden"));
    }

    public DistrictResponseDTO convertDistrictToDto(District district) {
        return DistrictResponseDTO.builder()
                .districtId(district.getDistrictId())
                .name(district.getName())
                .number(district.getNumber())
                .build();
    }
}
