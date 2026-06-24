package com.petstay.backend.dto.request;

import com.petstay.backend.entity.BookingRequest;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter

public class CreateBookingRequestDTO {

    private LocalDate startDate;
    private LocalDate endDate;
    private LocalDateTime timestamp;
    private boolean isActive;
    private boolean isClosed;

    private int sender_id;
    private List<Integer> listing_ids; // Ein Booking Request kann mehrere Listings haben
}
