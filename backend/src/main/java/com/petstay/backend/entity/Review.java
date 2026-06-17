package com.petstay.backend.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Review {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int reviewId;
    private int stars;
    private String comment;
    private LocalDateTime timestamp;

    //User ↔ Review
    @ManyToOne
    @JoinColumn(name = "author_id")
    private User author;       // erstellt

    //User ↔ Review
    @ManyToOne
    @JoinColumn(name = "recipient_id")
    private User recipient;    // erhält
}
