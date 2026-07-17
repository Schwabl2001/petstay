package com.petstay.backend.repositories;

import com.petstay.backend.entity.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ReviewRepository extends JpaRepository<Review, Integer> {

    List<Review> findByRecipient_UserId(int recipientId);

    List<Review> findByAuthor_UserId(int authorId);

    boolean existsByAuthor_UserIdAndRecipient_UserId(int authorId, int recipientId);

    long countByRecipient_UserId(int recipientId);

    @Query("SELECT AVG(r.rating) FROM Review r WHERE r.recipient.userId = :recipientId")
    Double findAverageRatingByRecipientId(@Param("recipientId") int recipientId);
}