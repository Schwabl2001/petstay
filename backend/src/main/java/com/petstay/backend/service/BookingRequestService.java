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
import jakarta.persistence.EntityNotFoundException;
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
                .isActive(createBookingRequestDTO.isActive())
                .isClosed(createBookingRequestDTO.isClosed())
                .build();

        BookingRequest bookingSaved = bookingRequestRepository.save(bookingRequest);
        return convertBookingRequestToDto(bookingSaved);
    }


    public BookingResponseDTO getBookingRequest(int bookingRequestId) {
        BookingRequest bookingRequest = bookingRequestRepository.findById(bookingRequestId)
                .orElseThrow(() -> new EntityNotFoundException("Buchungsanfrage nicht gefunden"));
        return convertBookingRequestToDto(bookingRequest);
    }

    public List<BookingResponseDTO> getAllBookingRequests() {
        return bookingRequestRepository.findAll()
                .stream()
                .map(this::convertBookingRequestToDto)
                .toList();
    }

    public BookingResponseDTO updateBookingRequest(int bookingRequestId, CreateBookingRequestDTO dto) {
        BookingRequest bookingRequest = bookingRequestRepository.findById(bookingRequestId)
                .orElseThrow(() -> new EntityNotFoundException("Buchungsanfrage nicht gefunden"));

        User sender = userRepository.findById(dto.getSenderId())
                .orElseThrow(() -> new EntityNotFoundException("User nicht gefunden"));

        List<Listing> listings = new ArrayList<>();
        if (dto.getListingIds() != null) {
            listings = listingRepository.findAllById(dto.getListingIds());
        }

        bookingRequest.setStartDate(dto.getStartDate());
        bookingRequest.setEndDate(dto.getEndDate());
        bookingRequest.setTimestamp(dto.getTimestamp());
        bookingRequest.setSender(sender);
        bookingRequest.setListings(listings);

        return convertBookingRequestToDto(bookingRequestRepository.save(bookingRequest));
    }

    public void deleteBookingRequest(int bookingRequestId) {
        bookingRequestRepository.findById(bookingRequestId)
                .orElseThrow(() -> new EntityNotFoundException("BookingRequest nicht gefunden"));
        bookingRequestRepository.deleteById(bookingRequestId);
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
                user.getEmail(),
                user.getProfilePicture(),
                user.getRole()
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



