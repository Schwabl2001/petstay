package com.petstay.backend.service;

import com.petstay.backend.dto.request.CreateBookingRequestDTO;
import com.petstay.backend.dto.response.BookingResponseDTO;
import com.petstay.backend.dto.response.ListingResponseDTO;
import com.petstay.backend.dto.response.PetTypeResponseDTO;
import com.petstay.backend.dto.response.UserResponseDTO;
import com.petstay.backend.entity.BookingRequest;
import com.petstay.backend.entity.Listing;
import com.petstay.backend.entity.PetType;
import com.petstay.backend.entity.User;
import com.petstay.backend.enums.BookingStatus;
import com.petstay.backend.repositories.BookingRequestRepository;
import com.petstay.backend.repositories.ListingRepository;
import com.petstay.backend.repositories.UserCrudRepository;
import com.petstay.backend.repositories.UserRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@AllArgsConstructor

@Service
public class BookingRequestService {

    private final BookingRequestRepository bookingRequestRepository;
    private final UserCrudRepository userCrudRepository;
    private final ListingRepository listingRepository;



    private BookingResponseDTO convertToDto(BookingRequest request) {
        return new BookingResponseDTO(
                request.getBookingRequestId(),
                request.getListing().getListingId(),
                request.getRequester().getUserId(),
                request.getRequester().getFirstName() + " " + request.getRequester().getLastName(),
                request.getStartDate(),
                request.getEndDate(),
                request.getStatus(),
                request.getTimestamp()
        );
    }

    //Buchungsanfrage erstellen
    public BookingResponseDTO createBookingRequest(CreateBookingRequestDTO dto) {
        User requester = userCrudRepository.findById(dto.getRequesterId())
                .orElseThrow(() -> new EntityNotFoundException("User nicht gefunden"));


        Listing listing = listingRepository.findById(dto.getListingId())
                .orElseThrow(() -> new EntityNotFoundException("Listing nicht gefunden"));


        BookingRequest bookingRequest = BookingRequest.builder()
                .requester(requester)
                .listing(listing)
                .startDate(dto.getStartDate())
                .endDate(dto.getEndDate())
                .timestamp(LocalDateTime.now())
                .status(BookingStatus.PENDING)
                .build();

        return convertToDto(bookingRequestRepository.save(bookingRequest));

    }

    //Anfrage annehmen
    public BookingResponseDTO acceptBooking(int bookingRequestId) {
        BookingRequest request = bookingRequestRepository.findById(bookingRequestId)
                .orElseThrow(() -> new EntityNotFoundException("Buchungsanfrage nicht gefunden!"));

        request.setStatus(BookingStatus.ACCEPTED);
        return convertToDto(bookingRequestRepository.save(request));
    }

    //Anfrage ablehnen
    public BookingResponseDTO rejectBooking(int bookingRequestId) {
        BookingRequest request = bookingRequestRepository.findById(bookingRequestId)
                .orElseThrow(() -> new EntityNotFoundException("Buchungsanfrage nicht gefunden!"));

        request.setStatus(BookingStatus.REJECTED);
        return convertToDto(bookingRequestRepository.save(request));
    }

    //Alle Anfragen die ein User gestellt hat
    public List<BookingResponseDTO> getRequestsMadeByUser(int userId) {
        return bookingRequestRepository.findByRequester_UserId(userId).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    //Alle Anfragen die ein User bekommen hat
    public List<BookingResponseDTO> getRequestsReceivedByUser(int ownerId) {
        return bookingRequestRepository.findByListing_Owner_UserId(ownerId).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }




}


