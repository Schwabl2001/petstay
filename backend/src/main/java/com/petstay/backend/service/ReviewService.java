package com.petstay.backend.service;

import com.petstay.backend.dto.request.CreateReviewDTO;
import com.petstay.backend.dto.response.ReviewResponseDTO;
import com.petstay.backend.entity.Review;
import com.petstay.backend.entity.User;
import com.petstay.backend.repositories.ReviewRepository;
import com.petstay.backend.repositories.UserCrudRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final UserCrudRepository userRepository;

    public ReviewResponseDTO createReview(CreateReviewDTO dto) {
        User author = userRepository.findById(dto.getAuthorId())
                .orElseThrow(() -> new EntityNotFoundException("Author (Bewerter) nicht gefunden"));

        User recipient = userRepository.findById(dto.getRecipientId())
                .orElseThrow(() -> new EntityNotFoundException("Recipient (Bewerteter) nicht gefunden"));

        Review review = Review.builder()
                .author(author)
                .recipient(recipient)
                .rating(dto.getRating())
                .comment(dto.getComment())
                .timestamp(LocalDateTime.now())
                .build();

        return convertToDto(reviewRepository.save(review));
    }

    public List<ReviewResponseDTO> getReviewsForUser(int recipientId) {
        return reviewRepository.findByRecipient_UserId(recipientId).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    private ReviewResponseDTO convertToDto(Review review) {
        return new ReviewResponseDTO(
                review.getReviewId(),
                review.getAuthor().getUserId(),
                review.getAuthor().getFirstName() + " " + review.getAuthor().getLastName(),
                review.getRecipient().getUserId(),
                review.getRating(),
                review.getComment(),
                review.getTimestamp()
        );
    }
}