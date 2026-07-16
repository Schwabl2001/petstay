package com.petstay.backend.repositories;

import com.petstay.backend.entity.Listing;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface ListingRepository extends JpaRepository<Listing, Integer> {
    List<Listing> findByOwner_UserId(int userId);

    @Query("SELECT l FROM Listing l WHERE l.active = true AND l.endDate >= :today")
    List<Listing> findAllActive(@Param("today") LocalDate today);

    @Query("SELECT l FROM Listing l WHERE " +
            "l.active = true AND " +
            "l.endDate >= :today AND " +
            "(:petTypeId IS NULL OR l.petType.petTypeId = :petTypeId) AND " +
            "(:breedId IS NULL OR l.breed.breedId = :breedId) AND " +
            "(:location IS NULL OR LOWER(l.location) LIKE LOWER(CONCAT('%', :location, '%'))) AND " +
            "(:startDate IS NULL OR l.endDate >= :startDate) AND " +
            "(:endDate IS NULL OR l.startDate <= :endDate)")
    List<Listing> filterListings(
            @Param("today") LocalDate today,
            @Param("petTypeId") Integer petTypeId,
            @Param("breedId") Integer breedId,
            @Param("location") String location,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate);
}
