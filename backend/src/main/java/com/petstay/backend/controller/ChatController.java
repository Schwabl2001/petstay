package com.petstay.backend.controller;

import com.petstay.backend.dto.request.CreateMessageDTO;
import com.petstay.backend.dto.request.MessageDTO;
import com.petstay.backend.entity.BookingRequest;
import com.petstay.backend.entity.Message;
import com.petstay.backend.repositories.BookingRequestRepository;
import com.petstay.backend.repositories.MessageRepository;
import jakarta.persistence.EntityNotFoundException;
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
    private final BookingRequestRepository bookingRequestRepository;

    @MessageMapping("/chat")
    public void processMessage(@Payload CreateMessageDTO dto) {
        BookingRequest bookingRequest = bookingRequestRepository.findById(dto.getBookingRequestId())
                .orElseThrow(() -> new EntityNotFoundException(
                        "BookingRequest nicht gefunden: " + dto.getBookingRequestId()));

        Message message = Message.builder()
                .senderId(dto.getSenderId())
                .recipientId(dto.getRecipientId())
                .text(dto.getText())
                .readStatus(false)
                .bookingRequest(bookingRequest)
                .build();

        Message savedMessage = messageRepository.save(message);

        MessageDTO messageDTO = MessageDTO.builder()
                .messageId(savedMessage.getMessageId())
                .senderId(savedMessage.getSenderId())
                .recipientId(savedMessage.getRecipientId())
                .text(savedMessage.getText())
                .timestamp(savedMessage.getTimestamp())
                .readStatus(savedMessage.isReadStatus())
                .bookingRequestId(bookingRequest.getBookingRequestId())
                .build();

        messagingTemplate.convertAndSendToUser(
                String.valueOf(savedMessage.getRecipientId()),
                "/queue/messages",
                messageDTO
        );
    }
}