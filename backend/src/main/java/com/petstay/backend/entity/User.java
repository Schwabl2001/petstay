package com.petstay.backend.entity;

import com.petstay.backend.enums.UserRole;
import jakarta.persistence.*;
import lombok.*;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(name = "users")
public class User implements UserDetails {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int userId;

    @Column(unique = true, nullable = false)
    private String username;

    private String firstName;
    private String lastName;

    @Column(unique = true, nullable = false)
    private String email;

    @Column(nullable = false)
    private String password;

    private String profilePicture;

    @Enumerated(value = EnumType.STRING)
    @Column(nullable = false)
    private UserRole userRole;

    @Column(nullable = false)
    private boolean enabled;

    /* * HINWEIS: Kommentiere diese Relationen erst wieder ein,
     * wenn du die Klassen BookingRequest, Review und Listing
     * ebenfalls (neu) erstellt hast, sonst kompiliert es nicht!
     *
     // @OneToMany(mappedBy = "sender")
     // private List<BookingRequest> sentRequests;

     // @OneToMany(mappedBy = "author")
     // private List<Review> writtenReviews;

     // @OneToMany(mappedBy = "recipient")
     // private List<Review> receivedReviews;

     // @OneToMany(mappedBy = "owner")
     // private List<Listing> listings;
     */

    // --- UserDetails Methoden für Spring Security ---

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority("ROLE_" + userRole.name()));
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return this.enabled;
    }
}