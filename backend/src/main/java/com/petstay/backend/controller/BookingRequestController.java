package com.petstay.backend.controller;

import com.petstay.backend.dto.request.CreateBookingRequestDTO;
import com.petstay.backend.dto.response.BookingResponseDTO;
import com.petstay.backend.service.BookingRequestService;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequiredArgsConstructor
@RestController
@RequestMapping("api/bookings")
public class BookingRequestController {


    private final BookingRequestService bookingRequestService;


    //Buchung erstellen
    @PostMapping
    public ResponseEntity<?> createBooking(@RequestBody CreateBookingRequestDTO dto) {
        try {
            BookingResponseDTO response = bookingRequestService.createBookingRequest(dto);
            return new ResponseEntity<>(response, HttpStatus.CREATED);
        } catch (EntityNotFoundException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
        } catch (Exception e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    //Buchung akzeptieren
    @PutMapping("/{id}/accept")
    public ResponseEntity<?> acceptBooking(@PathVariable("id") int bookingRequestId) {
        try {
            BookingResponseDTO response = bookingRequestService.acceptBooking(bookingRequestId);
            return new ResponseEntity<>(response, HttpStatus.OK);
        } catch (EntityNotFoundException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
        } catch (Exception e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    //Buchung ablehnen
    @PutMapping("/{id}/reject")
    public ResponseEntity<?> rejectBooking(@PathVariable("id") int bookingRequestId) {
        try {
            BookingResponseDTO response = bookingRequestService.rejectBooking(bookingRequestId);
            return new ResponseEntity<>(response, HttpStatus.OK);
        } catch (EntityNotFoundException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
        } catch (Exception e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    //Gestellte Anfragen
    @GetMapping("/sent/{userId}")
    public ResponseEntity<List<BookingResponseDTO>> getSentRequests(@PathVariable int userId) {
        return ResponseEntity.ok(bookingRequestService.getRequestsMadeByUser(userId));
    }

    //Erhaltene Anfragen
    @GetMapping("/received/{ownerId}")
    public ResponseEntity<List<BookingResponseDTO>> getReceivedRequests(@PathVariable int ownerId) {
        return ResponseEntity.ok(bookingRequestService.getRequestsReceivedByUser(ownerId));
    }

    //Admin: alle Buchungen
    @GetMapping
    public ResponseEntity<List<BookingResponseDTO>> getAllBookings() {
        return ResponseEntity.ok(bookingRequestService.getAllBookingRequests());
    }

    //Admin: Buchung löschen
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteBooking(@PathVariable("id") int bookingRequestId) {
        try {
            bookingRequestService.deleteBookingRequest(bookingRequestId);
            return ResponseEntity.ok("Buchung erfolgreich gelöscht");
        } catch (EntityNotFoundException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
        } catch (Exception e) {
            return new ResponseEntity<>(
                    "Buchung konnte nicht gelöscht werden: " + e.getMessage(),
                    HttpStatus.BAD_REQUEST
            );
        }
    }

}