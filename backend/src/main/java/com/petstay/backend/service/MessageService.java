package com.petstay.backend.service;

import com.petstay.backend.dto.request.CreateMessageDTO;
import com.petstay.backend.dto.response.MessageResponseDTO;
import com.petstay.backend.entity.BookingRequest;
import com.petstay.backend.entity.Message;
import com.petstay.backend.repositories.BookingRequestRepository;
import com.petstay.backend.repositories.MessageRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@AllArgsConstructor

@Service
public class MessageService {

    private final MessageRepository messageRepository;
    private final BookingRequestRepository bookingRequestRepository;

    public MessageResponseDTO createMessage(CreateMessageDTO dto) {
        BookingRequest bookingRequest = bookingRequestRepository.findById(dto.getBookingRequestId())
                .orElseThrow(() -> new EntityNotFoundException("BookingRequest nicht gefunden"));

        if (!bookingRequest.isActive()) {
            throw new RuntimeException("Chat nicht verfügbar - Anfrage noch nicht angenommen");
        }

        Message message = Message.builder()
                .text(dto.getText())
                .timestamp(dto.getTimestamp())
                .readStatus(dto.isReadStatus())
                .bookingRequest(bookingRequest)
                .build();

        return convertMessageToDto(messageRepository.save(message));
    }

    public MessageResponseDTO getMessage(int messageId) {
        Message message = messageRepository.findById(messageId)
                .orElseThrow(() -> new EntityNotFoundException("Message nicht gefunden"));
        return convertMessageToDto(message);
    }

    public List<MessageResponseDTO> getMessagesByBookingRequest(int bookingRequestId) {
        return messageRepository.findByBookingRequest_BookingRequestId(bookingRequestId)
                .stream()
                .map(this::convertMessageToDto)
                .toList();
    }

    public void deleteMessage(int messageId) {
        messageRepository.findById(messageId)
                .orElseThrow(() -> new EntityNotFoundException("Message nicht gefunden"));
        messageRepository.deleteById(messageId);
    }

    private MessageResponseDTO convertMessageToDto(Message message) {
        return new MessageResponseDTO(
                message.getMessageId(),
                message.getText(),
                message.getTimestamp(),
                message.isReadStatus(),
                message.getBookingRequest().getBookingRequestId()
        );
    }
}