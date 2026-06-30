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
import com.petstay.backend.repositories.BookingRequestRepository;
import com.petstay.backend.repositories.ListingRepository;
import com.petstay.backend.repositories.UserRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@AllArgsConstructor

@Service
public class BookingRequestService {

    private final BookingRequestRepository bookingRequestRepository;
    private final UserRepository userRepository;
    private final ListingRepository listingRepository;


    public BookingResponseDTO createBookingRequest(CreateBookingRequestDTO createBookingRequestDTO) {

        User sender = userRepository.findById(createBookingRequestDTO.getSenderId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Listing> listings = new ArrayList<>();
        if (createBookingRequestDTO.getListingIds() != null) {
            listings = listingRepository.findAllById(createBookingRequestDTO.getListingIds());
        }

        BookingRequest bookingRequest = BookingRequest.builder()
                .startDate(createBookingRequestDTO.getStartDate())
                .endDate(createBookingRequestDTO.getEndDate())
                .timestamp(createBookingRequestDTO.getTimestamp())
                .sender(sender)
                .listings(listings)
                .build();

        BookingRequest bookingSaved = bookingRequestRepository.save(bookingRequest);
        return convertBookingRequestToDto(bookingSaved);
    }


    private BookingResponseDTO convertBookingRequestToDto(BookingRequest bookingRequest) {
        return new BookingResponseDTO(
                bookingRequest.getBookingRequestId(),
                bookingRequest.getStartDate(),
                bookingRequest.getEndDate(),
                bookingRequest.getTimestamp(),
                bookingRequest.isActive(), //wegen Lombok Boolean Schreibweise so
                bookingRequest.isClosed(), //wegen Lombok Boolean Schreibweise so
                convertUserToDto(bookingRequest.getSender()), // konvertieren, weil UserResponseDTO erwartet wird (Entity enthält nur Datentyp User)
                convertListingListToDto(bookingRequest.getListings()) // geht durch Liste durch und konvertiert zu DTO

        );
    }


    private UserResponseDTO convertUserToDto(User user) {
        return new UserResponseDTO(
                user.getUserId(),
                user.getFirstName(),
                user.getLastName(),
                user.getUsername(),
                user.getEmail(),
                user.getProfilePicture(),
                user.getUserRole()
        );
    }


    private List<ListingResponseDTO> convertListingListToDto(List<Listing> listings) {
        return listings.stream()
                .map(this::convertListingToDto)
                .toList();
    }


    private ListingResponseDTO convertListingToDto(Listing listing) {
        return new ListingResponseDTO(
                listing.getListingId(),
                listing.getStartDate(),
                listing.getEndDate(),
                listing.getCreatedDate(),
                listing.getLocation(),
                listing.isActive(),
                listing.isClosed(),
                listing.getImage(),
                convertUserToDto(listing.getOwner()),
                convertPetTypeToDto(listing.getPetType())
        );
    }


    private PetTypeResponseDTO convertPetTypeToDto(PetType petType) {
        return new PetTypeResponseDTO(
                petType.getPetTypeId(),
                petType.getType()
        );
    }



}



