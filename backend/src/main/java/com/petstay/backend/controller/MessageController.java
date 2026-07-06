package com.petstay.backend.controller;

import com.petstay.backend.entity.Message;
import com.petstay.backend.repositories.MessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/messages")
@RequiredArgsConstructor
public class MessageController {

    private final MessageRepository messageRepository;

    @GetMapping("/{senderId}/{recipientId}")
    public ResponseEntity<List<Message>> getChatHistory(
            @PathVariable int senderId,
            @PathVariable int recipientId) {

        List<Message> history = messageRepository.findChatHistory(senderId, recipientId);
        return ResponseEntity.ok(history);
    }
}