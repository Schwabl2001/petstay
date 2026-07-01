package com.petstay.backend.controller;

import com.petstay.backend.dto.request.CreateReviewDTO;
import com.petstay.backend.dto.response.ReviewResponseDTO;
import com.petstay.backend.service.ReviewService;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequiredArgsConstructor

@RestController
@RequestMapping("api/reviews")
@CrossOrigin(origins = "http://localhost:5173")
public class ReviewController {

    private final ReviewService reviewService;


    @PostMapping
    public ResponseEntity<?> createReview(@RequestBody CreateReviewDTO dto) {
        try {
            ReviewResponseDTO response = reviewService.createReview(dto);
            return new ResponseEntity<>(response, HttpStatus.CREATED);
        } catch (EntityNotFoundException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
        } catch (Exception e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<ReviewResponseDTO>> getReviewsForUser(@PathVariable("userId") int userId) {
        return ResponseEntity.ok(reviewService.getReviewsForUser(userId));
    }
}


