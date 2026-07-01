package com.petstay.backend.repositories;

import com.petstay.backend.entity.BookingRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookingRequestRepository extends JpaRepository<BookingRequest, Integer> {

    List<BookingRequest> findByRequester_UserId(int requesterId);

    List<BookingRequest> findByListing_Owner_UserId(int ownerId);
}
