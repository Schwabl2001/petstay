package com.petstay.backend.controller;

import com.petstay.backend.dto.request.ChatInboxDTO;
import com.petstay.backend.dto.response.MessageDTO;
import com.petstay.backend.entity.Message;
import com.petstay.backend.repositories.MessageRepository;
import com.petstay.backend.service.MessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/messages")
@RequiredArgsConstructor
public class MessageController {

    private final MessageService messageService;

    @GetMapping("/inbox/{userId}")
    public ResponseEntity<List<ChatInboxDTO>> getInbox(@PathVariable int userId) {
        return ResponseEntity.ok(messageService.getUserInbox(userId));
    }

    @GetMapping("/booking/{bookingRequestId}")
    public ResponseEntity<List<MessageDTO>> getChatByBooking(@PathVariable int bookingRequestId) {
        return ResponseEntity.ok(messageService.getChatByBookingDTO(bookingRequestId));
    }

    @PatchMapping("/booking/{bookingRequestId}/read/{userId}")
    public ResponseEntity<Void> markRead(@PathVariable int bookingRequestId, @PathVariable int userId) {
        messageService.markMessagesAsRead(bookingRequestId, userId);
        return ResponseEntity.ok().build();
    }
}