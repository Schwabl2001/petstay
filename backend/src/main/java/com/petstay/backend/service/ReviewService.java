package com.petstay.backend.service;

import com.petstay.backend.dto.request.CreateReviewDTO;
import com.petstay.backend.dto.response.ReviewResponseDTO;
import com.petstay.backend.dto.response.UserResponseDTO;
import com.petstay.backend.entity.Review;
import com.petstay.backend.entity.User;
import com.petstay.backend.repositories.ReviewRepository;
import com.petstay.backend.repositories.UserRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@AllArgsConstructor

@Service
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final UserRepository userRepository;

    public ReviewResponseDTO createReview(CreateReviewDTO dto) {
        User author = userRepository.findById(dto.getAuthorId())
                .orElseThrow(() -> new EntityNotFoundException("Author nicht gefunden"));

        User recipient = userRepository.findById(dto.getRecipientId())
                .orElseThrow(() -> new EntityNotFoundException("Recipient nicht gefunden"));

        Review review = Review.builder()
                .stars(dto.getStars())
                .comment(dto.getComment())
                .timestamp(dto.getTimestamp())
                .author(author)
                .recipient(recipient)
                .build();

        return convertReviewToDto(reviewRepository.save(review));
    }

    public ReviewResponseDTO getReview(int reviewId) {
        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new EntityNotFoundException("Review nicht gefunden"));
        return convertReviewToDto(review);
    }

    public List<ReviewResponseDTO> getAllReviews() {
        return reviewRepository.findAll()
                .stream()
                .map(this::convertReviewToDto)
                .toList();
    }

    public void deleteReview(int reviewId) {
        reviewRepository.findById(reviewId)
                .orElseThrow(() -> new EntityNotFoundException("Review nicht gefunden"));
        reviewRepository.deleteById(reviewId);
    }

    private ReviewResponseDTO convertReviewToDto(Review review) {
        return new ReviewResponseDTO(
                review.getReviewId(),
                review.getStars(),
                review.getComment(),
                review.getTimestamp(),
                convertUserToDto(review.getAuthor()),
                convertUserToDto(review.getRecipient())
        );
    }

    private UserResponseDTO convertUserToDto(User user) {
        return new UserResponseDTO(
                user.getUserId(),
                user.getFirstName(),
                user.getLastName(),
                user.getUsername(),
                user.getEmail(),
                user.getProfilePicture(),
                user.getUserRole()
        );
    }
}
