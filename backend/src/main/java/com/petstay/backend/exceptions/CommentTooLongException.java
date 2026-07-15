package com.petstay.backend.exceptions;

public class CommentTooLongException extends RuntimeException {
    public CommentTooLongException(String message) {
        super(message);
    }
}
