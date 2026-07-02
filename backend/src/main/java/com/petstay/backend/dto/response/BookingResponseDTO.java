package com.petstay.backend.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.petstay.backend.enums.BookingStatus;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter

public class BookingResponseDTO {

    private int bookingRequestId;
    private LocalDate startDate;
    private LocalDate endDate;
    private LocalDateTime timestamp;
    private BookingStatus bookingStatus;
    private UserResponseDTO requester;
    private ListingResponseDTO listing;
}
