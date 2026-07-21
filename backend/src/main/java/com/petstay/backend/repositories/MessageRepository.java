package com.petstay.backend.repositories;

import com.petstay.backend.entity.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MessageRepository extends JpaRepository<Message, Integer> {

    @Query("SELECT m FROM Message m WHERE (m.senderId = :user1 AND m.recipientId = :user2) OR (m.senderId = :user2 AND m.recipientId = :user1) ORDER BY m.timestamp ASC")
    List<Message> findChatHistory(@Param("user1") int user1, @Param("user2") int user2);

    List<Message> findByBookingRequest_BookingRequestIdOrderByTimestampAsc(int bookingRequestId);

    List<Message> findByBookingRequest_BookingRequestIdAndRecipientIdAndReadStatusFalse(int bookingRequestId, int recipientId);

    //Löschen Chat nach ablehnung
    void deleteByBookingRequest_BookingRequestId(int bookingRequestId);
}