package com.petstay.backend.exceptions;

public class DuplicateBookingRequestException extends RuntimeException {
    public DuplicateBookingRequestException(String message) {
        super(message);
    }
}
