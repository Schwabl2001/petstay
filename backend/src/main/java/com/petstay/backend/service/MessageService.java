package com.petstay.backend.service;

import com.petstay.backend.dto.request.ChatInboxDTO;
import com.petstay.backend.dto.response.MessageDTO;
import com.petstay.backend.entity.BookingRequest;
import com.petstay.backend.entity.Listing;
import com.petstay.backend.entity.Message;
import com.petstay.backend.entity.User;
import com.petstay.backend.repositories.BookingRequestRepository;
import com.petstay.backend.repositories.MessageRepository;
import org.springframework.transaction.annotation.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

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

    @Transactional(readOnly = true)
    public List<ChatInboxDTO> getUserInbox(int userId) {
        List<BookingRequest> bookings = bookingRequestRepository.findAllChatsForUser(userId);
        List<ChatInboxDTO> inboxList = new ArrayList<>();

        for (BookingRequest booking : bookings) {
            List<Message> messages = messageRepository
                    .findByBookingRequest_BookingRequestIdOrderByTimestampAsc(booking.getBookingRequestId());

            String lastText = "Noch keine Nachrichten";
            LocalDateTime lastTimestamp = booking.getTimestamp();
            if (!messages.isEmpty()) {
                Message last = messages.get(messages.size() - 1);
                lastText = last.getText();
                lastTimestamp = last.getTimestamp();
            }

            User requester = booking.getRequester();
            User owner = booking.getListing().getOwner();
            User partner = (requester.getUserId() == userId) ? owner : requester;
            Listing listing = booking.getListing();

            long unread = messageRepository
                    .findByBookingRequest_BookingRequestIdAndRecipientIdAndReadStatusFalse(
                            booking.getBookingRequestId(), userId).size();

            inboxList.add(ChatInboxDTO.builder()
                    .bookingRequestId(booking.getBookingRequestId())
                    .bookingStatus(booking.getStatus().name())
                    .partnerId(partner.getUserId())
                    .partnerName(partner.getFirstName() + " " + partner.getLastName())
                    .partnerAvatarUrl(partner.getProfilePicture())
                    .listingId(listing.getListingId())
                    .listingTitle(listing.getPetName())
                    .listingImageUrl(listing.getImage())
                    .listingActive(listing.isActive())
                    .listingClosed(listing.isClosed())
                    .lastMessage(lastText)
                    .lastMessageTimestamp(lastTimestamp)
                    .unreadCount(unread)
                    .build());
        }

        inboxList.sort((a, b) -> b.getLastMessageTimestamp().compareTo(a.getLastMessageTimestamp()));
        return inboxList;
    }

    public List<MessageDTO> getChatByBookingDTO(int bookingRequestId) {
        return messageRepository
                .findByBookingRequest_BookingRequestIdOrderByTimestampAsc(bookingRequestId)
                .stream()
                .map(m -> MessageDTO.builder()
                        .messageId(m.getMessageId())
                        .senderId(m.getSenderId())
                        .recipientId(m.getRecipientId())
                        .text(m.getText())
                        .timestamp(m.getTimestamp())
                        .readStatus(m.isReadStatus())
                        .bookingRequestId(m.getBookingRequest().getBookingRequestId())
                        .build())
                .collect(Collectors.toList());
    }
}