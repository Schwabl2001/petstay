package com.petstay.backend.repositories;

import com.petstay.backend.entity.BookingRequest;
import com.petstay.backend.enums.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookingRequestRepository extends JpaRepository<BookingRequest, Integer> {

    List<BookingRequest> findByRequester_UserId(int requesterId);

    List<BookingRequest> findByListing_Owner_UserId(int ownerId);

    List<BookingRequest> findByListing_ListingIdAndStatusIn(int listingId, List<BookingStatus> statuses);


    @Query("SELECT b FROM BookingRequest b " +
            "WHERE (b.requester.userId = :userId OR b.listing.owner.userId = :userId) " +
            "AND b.status <> com.petstay.backend.enums.BookingStatus.REJECTED " +
            "ORDER BY b.bookingRequestId DESC")
    List<BookingRequest> findAllChatsForUser(@Param("userId") int userId);

    boolean existsByRequester_UserIdAndListing_ListingId(int requesterId, int listingId);
}