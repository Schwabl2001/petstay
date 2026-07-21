package com.petstay.backend.service;

import com.petstay.backend.dto.request.CreateReviewDTO;
import com.petstay.backend.dto.response.ReviewResponseDTO;
import com.petstay.backend.entity.Review;
import com.petstay.backend.entity.User;
import com.petstay.backend.exceptions.CommentTooLongException;
import com.petstay.backend.exceptions.DuplicateReviewException;
import com.petstay.backend.exceptions.InvalidRatingException;
import com.petstay.backend.exceptions.ReviewNotFoundException;
import com.petstay.backend.exceptions.SelfReviewException;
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

    private static final int MIN_RATING = 1;
    private static final int MAX_RATING = 5;
    private static final int MAX_COMMENT_LENGTH = 1000;

    public ReviewResponseDTO createReview(CreateReviewDTO dto) {
        User author = userRepository.findById(dto.getAuthorId())
                .orElseThrow(() -> new EntityNotFoundException("Author (Bewerter) nicht gefunden"));

        User recipient = userRepository.findById(dto.getRecipientId())
                .orElseThrow(() -> new EntityNotFoundException("Recipient (Bewerteter) nicht gefunden"));

        if (dto.getAuthorId() == dto.getRecipientId()) {
            throw new SelfReviewException("Man kann sich nicht selbst bewerten");
        }

        if (dto.getRating() < MIN_RATING || dto.getRating() > MAX_RATING) {
            throw new InvalidRatingException(
                    "Rating muss zwischen " + MIN_RATING + " und " + MAX_RATING + " liegen");
        }

        if (dto.getComment() != null && dto.getComment().length() > MAX_COMMENT_LENGTH) {
            throw new CommentTooLongException(
                    "Kommentar darf maximal " + MAX_COMMENT_LENGTH + " Zeichen lang sein");
        }

        boolean alreadyReviewed = reviewRepository
                .existsByAuthor_UserIdAndRecipient_UserId(dto.getAuthorId(), dto.getRecipientId());
        if (alreadyReviewed) {
            throw new DuplicateReviewException("Du hast diesen User bereits bewertet");
        }

        Review review = Review.builder()
                .author(author)
                .recipient(recipient)
                .rating(dto.getRating())
                .comment(dto.getComment())
                .timestamp(LocalDateTime.now())
                .build();

        return convertToDto(reviewRepository.save(review));
    }

    public ReviewResponseDTO getReviewById(int reviewId) {
        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new ReviewNotFoundException("Review mit ID " + reviewId + " nicht gefunden"));
        return convertToDto(review);
    }

    public List<ReviewResponseDTO> getReviewsForUser(int recipientId) {
        return reviewRepository.findByRecipient_UserId(recipientId).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }


    public List<ReviewResponseDTO> getReviewsByAuthor(int authorId) {
        return reviewRepository.findByAuthor_UserId(authorId).stream()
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