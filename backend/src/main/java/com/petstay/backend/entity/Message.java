package com.petstay.backend.entity;

@Entity
public class Message {
    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    private String text;
    private LocalDateTime timestamp;
    private boolean readStatus;
}
