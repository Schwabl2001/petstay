package com.petstay.backend.controller;

import com.petstay.backend.dto.request.CreateBookingRequestDTO;
import com.petstay.backend.dto.response.BookingResponseDTO;
import com.petstay.backend.service.BookingRequestService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RequiredArgsConstructor


@RestController
@RequestMapping("api/bookingRequest")
@CrossOrigin(origins = "http://localhost:5173")

public class BookingRequestController {

    private final BookingRequestService bookingRequestService;

    @PostMapping
    public ResponseEntity<BookingResponseDTO> createBookingRequest (@RequestBody CreateBookingRequestDTO createBookingRequestDTO) {
        return new ResponseEntity<>(bookingRequestService.createBookingRequest(createBookingRequestDTO), HttpStatus.OK);
    }




}
