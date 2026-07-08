package com.petstay.backend.service;

import com.petstay.backend.dto.request.ChatInboxDTO;
import com.petstay.backend.entity.BookingRequest;
import com.petstay.backend.entity.Message;
import com.petstay.backend.repositories.BookingRequestRepository;
import com.petstay.backend.repositories.MessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class MessageService {

    private final MessageRepository messageRepository;
    private final BookingRequestRepository bookingRequestRepository;

    public List<Message> getChatHistory(int senderId, int recipientId) {
        return messageRepository.findChatHistory(senderId, recipientId);
    }

    public List<Message> getChatByBooking(int bookingRequestId) {
        return messageRepository.findByBookingRequest_BookingRequestIdOrderByTimestampAsc(bookingRequestId);
    }

    public void markMessagesAsRead(int bookingRequestId, int recipientId) {
        List<Message> unreadMessages = messageRepository.findByBookingRequest_BookingRequestIdAndRecipientIdAndReadStatusFalse(bookingRequestId, recipientId);
        for (Message msg : unreadMessages) {
            msg.setReadStatus(true);
        }
        messageRepository.saveAll(unreadMessages);
    }

    public List<ChatInboxDTO> getUserInbox(int userId) {
        List<BookingRequest> bookings = bookingRequestRepository.findAllChatsForUser(userId);
        List<ChatInboxDTO> inboxList = new ArrayList<>();

        for (BookingRequest booking : bookings) {
            List<Message> messages = messageRepository.findByBookingRequest_BookingRequestIdOrderByTimestampAsc(booking.getBookingRequestId());

            String lastText = "Noch keine Nachrichten";
            if (!messages.isEmpty()) {
                lastText = messages.get(messages.size() - 1).getText();
            }
            int partnerId = (booking.getRequester().getUserId() == userId)
                    ? booking.getListing().getOwner().getUserId()
                    : booking.getRequester().getUserId();

            String partnerName = "User #" + partnerId;

            inboxList.add(new ChatInboxDTO(
                    booking.getBookingRequestId(),
                    partnerId,
                    partnerName,
                    lastText
            ));
        }

        return inboxList;
    }
}