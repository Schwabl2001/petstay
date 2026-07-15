package com.petstay.backend.components;

import com.petstay.backend.exceptions.CommentTooLongException;
import com.petstay.backend.exceptions.DuplicateBookingRequestException;
import com.petstay.backend.exceptions.DuplicateReviewException;
import com.petstay.backend.exceptions.EmptyFileException;
import com.petstay.backend.exceptions.FileUploadException;
import com.petstay.backend.exceptions.InvalidBookingStatusException;
import com.petstay.backend.exceptions.InvalidDateRangeException;
import com.petstay.backend.exceptions.InvalidRatingException;
import com.petstay.backend.exceptions.ReviewNotFoundException;
import com.petstay.backend.exceptions.SelfReviewException;
import com.petstay.backend.exceptions.UserAlreadyExistsException;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;

@RestControllerAdvice
public class GlobalExceptionHandler extends ResponseEntityExceptionHandler {

    //Allgemein

    @ExceptionHandler(EntityNotFoundException.class)
    public ProblemDetail handleEntityNotFound(EntityNotFoundException e) {
        ProblemDetail problemDetail = ProblemDetail.forStatus(HttpStatus.NOT_FOUND);
        problemDetail.setTitle("Element nicht gefunden");
        problemDetail.setDetail(e.getMessage());
        return problemDetail;
    }

    @ExceptionHandler(UserAlreadyExistsException.class)
    public ProblemDetail handleUserAlreadyExists(UserAlreadyExistsException e) {
        ProblemDetail problemDetail = ProblemDetail.forStatus(HttpStatus.CONFLICT);
        problemDetail.setTitle("User existiert bereits");
        problemDetail.setDetail(e.getMessage());
        return problemDetail;
    }

    //Review-spezifisch

    @ExceptionHandler(ReviewNotFoundException.class)
    public ProblemDetail handleReviewNotFound(ReviewNotFoundException e) {
        ProblemDetail problemDetail = ProblemDetail.forStatus(HttpStatus.NOT_FOUND);
        problemDetail.setTitle("Bewertung nicht gefunden");
        problemDetail.setDetail(e.getMessage());
        return problemDetail;
    }

    @ExceptionHandler(InvalidRatingException.class)
    public ProblemDetail handleInvalidRating(InvalidRatingException e) {
        ProblemDetail problemDetail = ProblemDetail.forStatus(HttpStatus.BAD_REQUEST);
        problemDetail.setTitle("Ungültiges Rating");
        problemDetail.setDetail(e.getMessage());
        return problemDetail;
    }

    @ExceptionHandler(SelfReviewException.class)
    public ProblemDetail handleSelfReview(SelfReviewException e) {
        ProblemDetail problemDetail = ProblemDetail.forStatus(HttpStatus.BAD_REQUEST);
        problemDetail.setTitle("Selbstbewertung nicht erlaubt");
        problemDetail.setDetail(e.getMessage());
        return problemDetail;
    }

    @ExceptionHandler(DuplicateReviewException.class)
    public ProblemDetail handleDuplicateReview(DuplicateReviewException e) {
        ProblemDetail problemDetail = ProblemDetail.forStatus(HttpStatus.CONFLICT);
        problemDetail.setTitle("Bewertung bereits vorhanden");
        problemDetail.setDetail(e.getMessage());
        return problemDetail;
    }

    @ExceptionHandler(CommentTooLongException.class)
    public ProblemDetail handleCommentTooLong(CommentTooLongException e) {
        ProblemDetail problemDetail = ProblemDetail.forStatus(HttpStatus.BAD_REQUEST);
        problemDetail.setTitle("Kommentar zu lang");
        problemDetail.setDetail(e.getMessage());
        return problemDetail;
    }

    //Booking-spezifisch

    @ExceptionHandler(DuplicateBookingRequestException.class)
    public ProblemDetail handleDuplicateBookingRequest(DuplicateBookingRequestException e) {
        ProblemDetail problemDetail = ProblemDetail.forStatus(HttpStatus.CONFLICT);
        problemDetail.setTitle("Buchungsanfrage bereits vorhanden");
        problemDetail.setDetail(e.getMessage());
        return problemDetail;
    }

    @ExceptionHandler(InvalidBookingStatusException.class)
    public ProblemDetail handleInvalidBookingStatus(InvalidBookingStatusException e) {
        ProblemDetail problemDetail = ProblemDetail.forStatus(HttpStatus.CONFLICT);
        problemDetail.setTitle("Buchung bereits bearbeitet");
        problemDetail.setDetail(e.getMessage());
        return problemDetail;
    }

    @ExceptionHandler(InvalidDateRangeException.class)
    public ProblemDetail handleInvalidDateRange(InvalidDateRangeException e) {
        ProblemDetail problemDetail = ProblemDetail.forStatus(HttpStatus.BAD_REQUEST);
        problemDetail.setTitle("Ungültiger Zeitraum");
        problemDetail.setDetail(e.getMessage());
        return problemDetail;
    }

    //Datei-Upload-spezifisch

    @ExceptionHandler(EmptyFileException.class)
    public ProblemDetail handleEmptyFile(EmptyFileException e) {
        ProblemDetail problemDetail = ProblemDetail.forStatus(HttpStatus.BAD_REQUEST);
        problemDetail.setTitle("Leere Datei");
        problemDetail.setDetail(e.getMessage());
        return problemDetail;
    }

    @ExceptionHandler(FileUploadException.class)
    public ProblemDetail handleFileUpload(FileUploadException e) {
        ProblemDetail problemDetail = ProblemDetail.forStatus(HttpStatus.INTERNAL_SERVER_ERROR);
        problemDetail.setTitle("Upload fehlgeschlagen");
        problemDetail.setDetail(e.getMessage());
        return problemDetail;
    }

    //Fallback

    @ExceptionHandler(RuntimeException.class)
    public ProblemDetail handleRuntime(RuntimeException e) {
        ProblemDetail problemDetail = ProblemDetail.forStatus(HttpStatus.INTERNAL_SERVER_ERROR);
        problemDetail.setTitle("Internal Server Error");
        problemDetail.setDetail(e.getMessage());
        return problemDetail;
    }
}