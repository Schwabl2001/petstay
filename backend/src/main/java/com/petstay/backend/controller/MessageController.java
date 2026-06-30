package com.petstay.backend.controller;

import com.petstay.backend.dto.request.CreateMessageDTO;
import com.petstay.backend.dto.response.MessageResponseDTO;
import com.petstay.backend.service.MessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequiredArgsConstructor
@RestController
@RequestMapping("api/message")
@CrossOrigin(origins = "http://localhost:5173")
public class MessageController {

    private final MessageService messageService;

    @PostMapping
    public ResponseEntity<MessageResponseDTO> createMessage(@RequestBody CreateMessageDTO createMessageDTO) {
        return new ResponseEntity<>(messageService.createMessage(createMessageDTO), HttpStatus.CREATED);
    }

    @GetMapping("{messageId}")
    public ResponseEntity<MessageResponseDTO> getMessage(@PathVariable int messageId) {
        return new ResponseEntity<>(messageService.getMessage(messageId), HttpStatus.OK);
    }

    @GetMapping("booking/{bookingRequestId}")
    public ResponseEntity<List<MessageResponseDTO>> getMessagesByBookingRequest(@PathVariable int bookingRequestId) {
        return new ResponseEntity<>(messageService.getMessagesByBookingRequest(bookingRequestId), HttpStatus.OK);
    }

    @DeleteMapping("{messageId}")
    public ResponseEntity<String> deleteMessage(@PathVariable int messageId) {
        messageService.deleteMessage(messageId);
        return ResponseEntity.ok("Message erfolgreich gelöscht");
    }
}