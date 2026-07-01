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

    private int listingId;
    private int requesterId;
    private LocalDate startDate;
    private LocalDate endDate;
    private String message;
}
