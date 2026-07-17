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

    // Alle aktiven Listings (endDate >= heute)
    @Query("SELECT l FROM Listing l WHERE  l.active = true AND l.endDate >= :today")
    List<Listing> findAllActive(@Param("today") LocalDate today);

    @Query("SELECT l FROM Listing l WHERE " +
            "l.active = true AND " +
            "l.endDate >= :today AND " +
            "(:petTypeId IS NULL OR l.petType.petTypeId = :petTypeId) AND " +
            "(:breedId IS NULL OR l.breed.breedId = :breedId) AND " +
            "(:districtId IS NULL OR l.district.districtId = :districtId) AND " +
            "(:startDate IS NULL OR l.endDate >= :startDate) AND " +
            "(:endDate IS NULL OR l.startDate <= :endDate)")
    List<Listing> filterListings(
            @Param("today") LocalDate today,
            @Param("petTypeId") Integer petTypeId,
            @Param("breedId") Integer breedId,
            @Param("districtId") Integer districtId,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate);
}
