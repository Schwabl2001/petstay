package com.petstay.backend.controller;

import com.petstay.backend.dto.request.CreateBookingRequestDTO;
import com.petstay.backend.dto.response.BookingResponseDTO;
import com.petstay.backend.service.BookingRequestService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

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

    @GetMapping("{bookingRequestId}")
    public ResponseEntity<BookingResponseDTO> serchBookingRequest (@PathVariable int bookingRequestId) {
        return new ResponseEntity<>(bookingRequestService.getBookingRequest(bookingRequestId), HttpStatus.OK);
    }

    @GetMapping
    public ResponseEntity<List<BookingResponseDTO>> getAllBookingRequests() {
        return new ResponseEntity<>(bookingRequestService.getAllBookingRequests(), HttpStatus.OK);
    }

    @PutMapping("{bookingRequestId}")
    public ResponseEntity<BookingResponseDTO> updateBookingRequest(@PathVariable int bookingRequestId, @RequestBody CreateBookingRequestDTO createBookingRequestDTO) {
        return new ResponseEntity<>(bookingRequestService.updateBookingRequest(bookingRequestId, createBookingRequestDTO), HttpStatus.OK);
    }

    @DeleteMapping("{bookingRequestId}")
    public ResponseEntity<String> deleteBookingRequest(@PathVariable int bookingRequestId) {
        bookingRequestService.deleteBookingRequest(bookingRequestId);
        return ResponseEntity.ok("BookingRequest erfolgreich gelöscht");
    }




}
