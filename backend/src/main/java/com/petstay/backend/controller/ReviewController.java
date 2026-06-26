package com.petstay.backend.controller;

import com.petstay.backend.dto.request.CreateReviewDTO;
import com.petstay.backend.dto.response.ReviewResponseDTO;
import com.petstay.backend.service.ReviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequiredArgsConstructor

@RestController
@RequestMapping("api/review")
@CrossOrigin(origins = "http://localhost:5173")
public class ReviewController {

    private final ReviewService reviewService;

    @PostMapping
    public ResponseEntity<ReviewResponseDTO> createReview(@RequestBody CreateReviewDTO createReviewDTO) {
        return new ResponseEntity<>(reviewService.createReview(createReviewDTO), HttpStatus.CREATED);
    }

    @GetMapping("{reviewId}")
    public ResponseEntity<ReviewResponseDTO> getReview(@PathVariable int reviewId) {
        return new ResponseEntity<>(reviewService.getReview(reviewId), HttpStatus.OK);
    }

    @GetMapping
    public ResponseEntity<List<ReviewResponseDTO>> getAllReviews() {
        return new ResponseEntity<>(reviewService.getAllReviews(), HttpStatus.OK);
    }

    @DeleteMapping("{reviewId}")
    public ResponseEntity<String> deleteReview(@PathVariable int reviewId) {
        reviewService.deleteReview(reviewId);
        return ResponseEntity.ok("Review erfolgreich gelöscht");
    }
}
