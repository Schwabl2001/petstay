package com.petstay.backend.service;

import com.petstay.backend.dto.request.CreateUserDTO;
import com.petstay.backend.dto.request.UpdateUserDTO;
import com.petstay.backend.dto.response.UserResponseDTO;
import com.petstay.backend.dto.securityDTO.AuthDTO;
import com.petstay.backend.dto.securityDTO.LoginDTO;
import com.petstay.backend.dto.securityDTO.RegisterDTO;
import com.petstay.backend.entity.User;
import com.petstay.backend.enums.UserRole;
import com.petstay.backend.exceptions.UserAlreadyExistsException;
import com.petstay.backend.repositories.UserCrudRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor // Generiert den Konstruktor für alle 'final' Felder (Dependency Injection)
public class UserService {

    private final UserCrudRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final TokenService tokenService; // Wird benötigt, um bei der Registrierung direkt einen Token auszustellen

    // ==========================================
    // 1. AUTHENTIFIZIERUNG & REGISTRIERUNG
    // ==========================================

    public AuthDTO register(RegisterDTO dto) {
        // 1. Prüfen, ob Username oder E-Mail schon existieren
        if (userRepository.findByUsernameOrEmail(dto.getUsername(), dto.getEmail()).isPresent()) {
            throw new UserAlreadyExistsException("Username oder E-Mail ist bereits vergeben!");
        }

        // 2. User-Objekt bauen und Passwort verschlüsseln
        User user = User.builder()
                .username(dto.getUsername())
                .email(dto.getEmail())
                .password(passwordEncoder.encode(dto.getPassword()))
                .firstName(dto.getFirstName()) // Falls im RegisterDTO vorhanden, sonst weglassen
                .lastName(dto.getLastName())   // Falls im RegisterDTO vorhanden, sonst weglassen
                .userRole(UserRole.USER)
                .enabled(true)
                .build();

        userRepository.save(user);

        String token = tokenService.generateToken(user);

        return AuthDTO.builder()
                .token(token)
                .userId(user.getUserId())
                .username(user.getUsername())
                .email(user.getEmail())
                .userRole(user.getUserRole())
                .build();
    }

    public User getUserByUsernameOrEmail(LoginDTO loginDTO) {
        return userRepository.findByUsernameOrEmail(loginDTO.getUsername(), loginDTO.getUsername())
                .orElseThrow(() -> new UsernameNotFoundException("Kein entsprechender User in der Datenbank gefunden!"));
    }


    //Amdin will User anlegen
    public UserResponseDTO createUser(CreateUserDTO createUserDTO) {
        User user = convertDtoToUser(createUserDTO);

        user.setPassword(passwordEncoder.encode(createUserDTO.getPassword()));
        user.setEnabled(true);

        if (createUserDTO.getUserRole() == null) {
            user.setUserRole(UserRole.USER);
        }

        userRepository.save(user);
        return convertUserToDto(user);
    }

    public UserResponseDTO getUser(int userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new EntityNotFoundException("User konnte nicht gefunden werden"));

        return convertUserToDto(user);
    }

    public List<UserResponseDTO> getAllUsers() {
        return userRepository.findAll()
                .stream()
                .map(this::convertUserToDto)
                .toList();
    }

    public UserResponseDTO updateUser(int userId, CreateUserDTO createUserDTO) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new EntityNotFoundException("User nicht gefunden"));

        user.setFirstName(createUserDTO.getFirstName());
        user.setLastName(createUserDTO.getLastName());
        user.setEmail(createUserDTO.getEmail());
        user.setUsername(createUserDTO.getUsername());

        // Wichtig: Nur wenn das Passwort geändert wurde, sollte es neu gehasht werden!
        if (createUserDTO.getPassword() != null && !createUserDTO.getPassword().isEmpty()) {
            user.setPassword(passwordEncoder.encode(createUserDTO.getPassword()));
        }

        user.setProfilePicture(createUserDTO.getProfilePicture());

        if (createUserDTO.getUserRole() != null) {
            user.setUserRole(createUserDTO.getUserRole());
        }

        userRepository.save(user);
        return convertUserToDto(user);
    }

    public void deleteUser(int userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new EntityNotFoundException("User nicht gefunden"));

        userRepository.delete(user);
    }


    public User convertDtoToUser(CreateUserDTO createUserDTO) {
        return User.builder()
                .firstName(createUserDTO.getFirstName())
                .lastName(createUserDTO.getLastName())
                .email(createUserDTO.getEmail())
                .username(createUserDTO.getUsername())
                .profilePicture(createUserDTO.getProfilePicture())
                .userRole(createUserDTO.getUserRole())
                .build();
    }

    public UserResponseDTO convertUserToDto(User user) {
        return new UserResponseDTO(
                user.getUserId(),
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                user.getUsername(),
                user.getProfilePicture(),
                user.getUserRole()
        );
    }

    public UserResponseDTO updateUserProfile(int userId, UpdateUserDTO dto) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new EntityNotFoundException("User nicht gefunden"));

        user.setFirstName(dto.getFirstName());
        user.setLastName(dto.getLastName());
        user.setUsername(dto.getUsername());
        user.setProfilePicture(dto.getProfilePicture());

        return convertUserToDto(userRepository.save(user));
    }
}