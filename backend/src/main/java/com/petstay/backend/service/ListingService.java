package com.petstay.backend.service;

import com.petstay.backend.dto.request.CreateListingDTO;
import com.petstay.backend.dto.response.*;
import com.petstay.backend.entity.*;
import com.petstay.backend.enums.BookingStatus;
import com.petstay.backend.repositories.*;
import com.petstay.backend.dto.response.ListingResponseDTO;
import com.petstay.backend.dto.response.PetTypeResponseDTO;
import com.petstay.backend.dto.response.UserResponseDTO;
import com.petstay.backend.dto.response.BreedResponseDTO;
import com.petstay.backend.entity.Listing;
import com.petstay.backend.entity.PetType;
import com.petstay.backend.entity.User;
import com.petstay.backend.entity.Breed;
import com.petstay.backend.repositories.*;
import com.petstay.backend.exceptions.InvalidDateRangeException;
import jakarta.persistence.EntityNotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@AllArgsConstructor
@Service
public class ListingService {

    private final ListingRepository listingRepository;
    private final UserCrudRepository userRepository;
    private final PetTypeRepository petTypeRepository;
    private final BreedRepository breedRepository;
    private final DistrictRepository districtRepository;
    private final ReviewRepository reviewRepository;
    private final BookingRequestRepository bookingRequestRepository;
    private final SimpMessagingTemplate messagingTemplate;

    public ListingResponseDTO createListing(CreateListingDTO dto) {
        User owner = userRepository.findById(dto.getOwnerId())
                .orElseThrow(() -> new EntityNotFoundException("User nicht gefunden"));

        PetType petType = petTypeRepository.findById(dto.getPetTypeId())
                .orElseThrow(() -> new EntityNotFoundException("Tierart nicht gefunden"));


        Breed breed = null;
        if (dto.getBreedId() != null && dto.getBreedId() > 0) {
            breed = breedRepository.findById(dto.getBreedId())
                    .orElseThrow(() -> new EntityNotFoundException("Rasse nicht gefunden"));
        }

        Listing listing = Listing.builder()
                .petName(dto.getPetName())
                .startDate(dto.getStartDate())
                .endDate(dto.getEndDate())
                .createdDate(dto.getCreatedDate())
                .active(dto.isActive())
                .closed(dto.isClosed())
                .image(dto.getImage())
                .owner(owner)
                .petType(petType)
                .breed(breed)
                .customBreed(dto.getCustomBreed()) //Freitext, falls "Sonstige" gewählt wurde
                .district(searchDistrict(dto))
                .traits(dto.getTraits())
                .build();

        if (dto.getStartDate().isBefore(LocalDate.now())) {
            throw new InvalidDateRangeException("Startdatum darf nicht in der Vergangenheit liegen!");
        }
        if (dto.getEndDate().isBefore(dto.getStartDate())) {
            throw new InvalidDateRangeException("Enddatum muss nach dem Startdatum liegen!");
        }

        return convertListingToDto(listingRepository.save(listing));
    }

    public ListingResponseDTO getListing(int listingId) {
        Listing listing = listingRepository.findById(listingId)
                .orElseThrow(() -> new EntityNotFoundException("Listing nicht gefunden"));

        return convertListingToDto(listing);
    }

    /** Öffentliche Liste — nur aktuell aktive Anzeigen (für Suche/Startseite). */
    public List<ListingResponseDTO> getAllListings() {
        return listingRepository.findAllActive(LocalDate.now())
                .stream()
                .map(this::convertListingToDto)
                .toList();
    }

    /** Admin: WIRKLICH alle Anzeigen, auch inaktive/abgeschlossene. */
    public List<ListingResponseDTO> getAllListingsForAdmin() {
        return listingRepository.findAll()
                .stream()
                .map(this::convertListingToDto)
                .toList();
    }

    public ListingResponseDTO updateListing(int listingId, CreateListingDTO dto) {
        Listing listing = listingRepository.findById(listingId)
                .orElseThrow(() -> new EntityNotFoundException("Anzeige nicht gefunden"));

        User owner = userRepository.findById(dto.getOwnerId())
                .orElseThrow(() -> new EntityNotFoundException("User nicht gefunden"));

        PetType petType = petTypeRepository.findById(dto.getPetTypeId())
                .orElseThrow(() -> new EntityNotFoundException("Tierart nicht gefunden"));


        Breed breed = null;
        if (dto.getBreedId() != null && dto.getBreedId() > 0) {
            breed = breedRepository.findById(dto.getBreedId())
                    .orElseThrow(() -> new EntityNotFoundException("Rasse nicht gefunden"));
        }

        boolean datesChanged = !listing.getStartDate().equals(dto.getStartDate())
                || !listing.getEndDate().equals(dto.getEndDate());

        listing.setPetName(dto.getPetName());
        listing.setStartDate(dto.getStartDate());
        listing.setEndDate(dto.getEndDate());
        listing.setCreatedDate(dto.getCreatedDate());
        listing.setDistrict(searchDistrict(dto));
        listing.setActive(dto.isActive());
        listing.setClosed(dto.isClosed());
        listing.setImage(dto.getImage());
        listing.setOwner(owner);
        listing.setPetType(petType);
        listing.setBreed(breed);
        listing.setCustomBreed(dto.getCustomBreed());
        listing.setTraits(dto.getTraits());

        Listing saved = listingRepository.save(listing);

        if (datesChanged) {
            syncBookingDatesAndNotify(saved);
        }

        return convertListingToDto(saved);
    }

    /** Zieht offene/bestätigte Buchungen auf den neuen Zeitraum des Listings
     *  nach und informiert jeden Anfragenden per Notification darüber. */
    private void syncBookingDatesAndNotify(Listing listing) {
        List<BookingRequest> affected = bookingRequestRepository.findByListing_ListingIdAndStatusIn(
                listing.getListingId(),
                List.of(BookingStatus.PENDING, BookingStatus.ACCEPTED)
        );

        for (BookingRequest booking : affected) {
            booking.setStartDate(listing.getStartDate());
            booking.setEndDate(listing.getEndDate());
            bookingRequestRepository.save(booking);

            messagingTemplate.convertAndSendToUser(
                    String.valueOf(booking.getRequester().getUserId()),
                    "/notifications",
                    "Der Zeitraum für \"" + listing.getPetName() + "\" wurde geändert: "
                            + listing.getStartDate() + " bis " + listing.getEndDate()
            );
        }
    }

    /** Löschen darf nur der Owner der Anzeige selbst, oder ein Admin. */
    public void deleteListing(int listingId, String username, boolean isAdmin) {
        Listing listing = listingRepository.findById(listingId)
                .orElseThrow(() -> new EntityNotFoundException("Listing nicht gefunden"));

        if (!isAdmin && !listing.getOwner().getUsername().equals(username)) {
            throw new RuntimeException("Keine Berechtigung, diese Anzeige zu löschen!");
        }

        listingRepository.deleteById(listingId);
    }


    public List<ListingResponseDTO> geListingByUser(int userId) {
        return listingRepository.findByOwner_UserId(userId)
                .stream()
                .map(this::convertListingToDto)
                .toList();
    }
    //ADmin
    public ListingResponseDTO setListingStatus(int listingId, boolean active, boolean closed) {
        Listing listing = listingRepository.findById(listingId)
                .orElseThrow(() -> new EntityNotFoundException("Listing nicht gefunden"));

        listing.setActive(active);
        listing.setClosed(closed);

        return convertListingToDto(listingRepository.save(listing));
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
                convertDistrictToDTO(listing.getDistrict()),
                listing.getTraits()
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

    private PetTypeResponseDTO convertPetTypeToDto(PetType petType) {
        return new PetTypeResponseDTO(
                petType.getPetTypeId(),
                petType.getType()
        );
    }


    private BreedResponseDTO convertBreedToDto(Breed breed) {
        if (breed == null) return null;
        return new BreedResponseDTO(
                breed.getBreedId(),
                breed.getName()
        );
    }

    private DistrictResponseDTO convertDistrictToDTO (District district) {
        return new DistrictResponseDTO(
                district.getDistrictId(),
                district.getNumber(),
                district.getName()
        );
    }

    public List<ListingResponseDTO> filterListings(Integer petTypeId, Integer breedId, Integer districtId, LocalDate startDate, LocalDate endDate) {
        if (startDate != null && startDate.isBefore(LocalDate.now())) {
            throw new InvalidDateRangeException("Startdatum darf nicht in der Vergangenheit liegen!");
        }
        if (startDate != null && endDate != null && endDate.isBefore(startDate)) {
            throw new InvalidDateRangeException("Enddatum muss nach dem Startdatum liegen!");
        }

        return listingRepository.filterListings(LocalDate.now(), petTypeId, breedId, districtId, startDate, endDate)
                .stream()
                .map(this::convertListingToDto)
                .toList();
    }

    //Anzeige aktivieren/deaktivieren (User ändert Anzeigestatus)
    public ListingResponseDTO toggleActive(int listingId, String username) {
        Listing listing = listingRepository.findById(listingId)
                .orElseThrow(() -> new EntityNotFoundException("Listing nicht gefunden"));

        // Prüfen ob User der Owner ist
        if (!listing.getOwner().getUsername().equals(username)) {
            throw new RuntimeException("Keine Berechtigung!");
        }

        listing.setActive(!listing.isActive());

        return convertListingToDto(listingRepository.save(listing));
    }


    public District searchDistrict(CreateListingDTO dto) {
        District district = districtRepository.findById(dto.getDistrictId())
                .orElseThrow(() -> new EntityNotFoundException("Bezirk nicht gefunden"));

        return district;
    }





}