package com.petstay.backend.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.Audited;

import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int userId;

    private String firstName;
    private String lastName;
    @Column(unique = true, nullable = false)
    private String email;
    private String password;
    private String profilePicture;
    private String role;

    // User ↔ BookingRequest
    @OneToMany(mappedBy = "sender")
    private List<BookingRequest> sentRequests;

    //User ↔ Review
    @OneToMany(mappedBy = "author")
    private List<Review> writtenReviews;

    //User ↔ Review
    @OneToMany(mappedBy = "recipient")
    private List<Review> receivedReviews;

    //User → Listing
    @OneToMany(mappedBy = "owner")
    private List<Listing> listings;

}
