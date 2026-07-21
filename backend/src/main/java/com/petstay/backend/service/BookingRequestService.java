package com.petstay.backend.service;

import com.petstay.backend.dto.request.CreateBookingRequestDTO;
import com.petstay.backend.dto.response.*;
import com.petstay.backend.entity.*;
import com.petstay.backend.enums.BookingStatus;
import com.petstay.backend.repositories.BookingRequestRepository;
import com.petstay.backend.repositories.ListingRepository;
import com.petstay.backend.repositories.MessageRepository;
import com.petstay.backend.repositories.ReviewRepository;
import com.petstay.backend.repositories.UserRepository;
import com.petstay.backend.exceptions.DuplicateBookingRequestException;
import com.petstay.backend.exceptions.InvalidBookingStatusException;
import jakarta.persistence.EntityNotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@AllArgsConstructor
@Service
public class BookingRequestService {

    private final BookingRequestRepository bookingRequestRepository;
    private final UserRepository userRepository;
    private final ListingRepository listingRepository;
    private final SimpMessagingTemplate messagingTemplate;
    private final DistrictService districtService;
    private final ReviewRepository reviewRepository;
    private final MessageRepository messageRepository;

    public BookingResponseDTO createBookingRequest(CreateBookingRequestDTO dto) {

        User requester = userRepository.findById(dto.getRequesterId())
                .orElseThrow(() -> new EntityNotFoundException("User not found"));

        Listing listing = listingRepository.findById(dto.getListingId())
                .orElseThrow(() -> new EntityNotFoundException("Listing nicht gefunden"));

        boolean alreadyBooked = bookingRequestRepository
                .existsByRequester_UserIdAndListing_ListingId(dto.getRequesterId(), dto.getListingId());
        if (alreadyBooked) {
            throw new DuplicateBookingRequestException("Du hast bereits eine Anfrage für diese Anzeige gestellt!");
        }

        if (!listing.isActive()) {
            throw new RuntimeException("Diese Anzeige ist nicht mehr aktiv!");
        }


        BookingRequest bookingRequest = BookingRequest.builder()
                .startDate(dto.getStartDate())
                .endDate(dto.getEndDate())
                .timestamp(dto.getTimestamp())
                .requester(requester)
                .listing(listing)
                .status(BookingStatus.PENDING)
                .build();

        BookingRequest bookingSaved = bookingRequestRepository.save(bookingRequest);

        messagingTemplate.convertAndSendToUser(
                String.valueOf(listing.getOwner().getUserId()),
                "/notifications",
                "Neue Buchungsanfrage von " + requester.getFirstName() + " für " + listing.getPetName()
        );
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

        User requester = userRepository.findById(dto.getRequesterId())
                .orElseThrow(() -> new EntityNotFoundException("User nicht gefunden"));

        Listing listing = listingRepository.findById(dto.getListingId())
                .orElseThrow(() -> new EntityNotFoundException("Listing nicht gefunden"));

        bookingRequest.setStartDate(dto.getStartDate());
        bookingRequest.setEndDate(dto.getEndDate());
        bookingRequest.setTimestamp(dto.getTimestamp());
        bookingRequest.setRequester(requester);
        bookingRequest.setListing(listing);

        return convertBookingRequestToDto(bookingRequestRepository.save(bookingRequest));
    }

    public void deleteBookingRequest(int bookingRequestId) {
        if (!bookingRequestRepository.existsById(bookingRequestId)) {
            throw new EntityNotFoundException("BookingRequest nicht gefunden");
        }
        bookingRequestRepository.deleteById(bookingRequestId);
    }

    private BookingResponseDTO convertBookingRequestToDto(BookingRequest bookingRequest) {
        return new BookingResponseDTO(
                bookingRequest.getBookingRequestId(),
                bookingRequest.getStartDate(),
                bookingRequest.getEndDate(),
                bookingRequest.getTimestamp(),
                bookingRequest.getStatus(),
                convertUserToDto(bookingRequest.getRequester()),
                convertListingToDto(bookingRequest.getListing())
        );
    }

    private UserResponseDTO convertUserToDto(User user) {
        int reviewCount = (int) reviewRepository.countByRecipient_UserId(user.getUserId());
        Double avg = reviewRepository.findAverageRatingByRecipientId(user.getUserId());
        return new UserResponseDTO(
                user.getUserId(),
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                user.getUsername(),
                user.getProfilePicture(),
                user.getUserRole(),
                user.isEnabled(),
                reviewCount,
                avg != null ? avg : 0.0
        );
    }

    private ListingResponseDTO convertListingToDto(Listing listing) {
        return new ListingResponseDTO(
                listing.getListingId(),
                listing.getPetName(),
                listing.getStartDate(),
                listing.getEndDate(),
                listing.getCreatedDate(),
                listing.isActive(),
                listing.isClosed(),
                listing.getImage(),
                convertUserToDto(listing.getOwner()),
                convertPetTypeToDto(listing.getPetType()),
                convertBreedToDto(listing.getBreed()),
                listing.getCustomBreed(),
                districtService.convertDistrictToDto(listing.getDistrict()),
                listing.getTraits()
        );
    }

    private PetTypeResponseDTO convertPetTypeToDto(PetType petType) {
        return new PetTypeResponseDTO(
                petType.getPetTypeId(),
                petType.getType()
        );
    }

    @Transactional
    public BookingResponseDTO acceptBooking(int bookingRequestId) {
        BookingRequest request = bookingRequestRepository.findById(bookingRequestId)
                .orElseThrow(() -> new EntityNotFoundException("Buchung nicht gefunden"));

        if (request.getStatus() != BookingStatus.PENDING) {
            throw new InvalidBookingStatusException(
                    "Buchung wurde bereits bearbeitet (Status: " + request.getStatus() + ")");
        }

        request.setStatus(BookingStatus.ACCEPTED);
        BookingRequest saved = bookingRequestRepository.save(request);

        Listing listing = request.getListing();
        listing.setActive(false);
        listingRepository.save(listing);

        List<BookingRequest> otherPending = bookingRequestRepository
                .findByListing_ListingIdAndStatusIn(listing.getListingId(), List.of(BookingStatus.PENDING))
                .stream()
                .filter(b -> b.getBookingRequestId() != bookingRequestId)
                .toList();

        for (BookingRequest other : otherPending) {
            other.setStatus(BookingStatus.REJECTED);
            bookingRequestRepository.save(other);
            messageRepository.deleteByBookingRequest_BookingRequestId(other.getBookingRequestId());

            messagingTemplate.convertAndSendToUser(
                    String.valueOf(other.getRequester().getUserId()),
                    "/notifications",
                    "Deine Buchungsanfrage wurde abgelehnt, da die Anzeige bereits vergeben wurde."
            );
        }

        messagingTemplate.convertAndSendToUser(
                String.valueOf(request.getRequester().getUserId()),
                "/notifications",
                "Deine Buchungsanfrage wurde angenommen!"
        );

        return convertBookingRequestToDto(saved);
    }


    @Transactional
    public BookingResponseDTO rejectBooking(int bookingRequestId) {
        BookingRequest request = bookingRequestRepository.findById(bookingRequestId)
                .orElseThrow(() -> new EntityNotFoundException("Buchung nicht gefunden"));

        if (request.getStatus() != BookingStatus.PENDING) {
            throw new InvalidBookingStatusException(
                    "Buchung wurde bereits bearbeitet (Status: " + request.getStatus() + ")");
        }

        request.setStatus(BookingStatus.REJECTED);
        BookingRequest saved = bookingRequestRepository.save(request);

        messageRepository.deleteByBookingRequest_BookingRequestId(bookingRequestId);

        messagingTemplate.convertAndSendToUser(
                String.valueOf(request.getRequester().getUserId()),
                "/notifications",
                "Deine Buchungsanfrage wurde abgelehnt."
        );

        return convertBookingRequestToDto(saved);
    }

    public List<BookingResponseDTO> getRequestsMadeByUser(int userId) {
        return bookingRequestRepository.findByRequester_UserId(userId).stream()
                .map(this::convertBookingRequestToDto)
                .toList();
    }


    public List<BookingResponseDTO> getRequestsReceivedByUser(int ownerId) {
        return bookingRequestRepository.findByListing_Owner_UserId(ownerId).stream()
                .map(this::convertBookingRequestToDto)
                .toList();
    }

    private BreedResponseDTO convertBreedToDto(Breed breed) {
        if (breed == null) return null;
        return new BreedResponseDTO(
                breed.getBreedId(),
                breed.getName()
        );
    }
}