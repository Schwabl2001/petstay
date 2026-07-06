package com.petstay.backend.controller;

import com.petstay.backend.entity.Message;
import com.petstay.backend.repositories.MessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

@Controller
@RequiredArgsConstructor
public class ChatController {

    private final SimpMessagingTemplate messagingTemplate;
    private final MessageRepository messageRepository;

    @MessageMapping("/chat")
    public void processMessage(@Payload Message chatMessage) {
        Message savedMessage = messageRepository.save(chatMessage);
        messagingTemplate.convertAndSendToUser(
                String.valueOf(savedMessage.getRecipientId()),
                "/queue/messages",
                savedMessage
        );
    }
}