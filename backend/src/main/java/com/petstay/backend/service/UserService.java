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
import com.petstay.backend.repositories.ReviewRepository;
import com.petstay.backend.repositories.UserCrudRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserCrudRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final TokenService tokenService; // Wird benötigt, um bei der Registrierung direkt einen Token auszustellen
    private final ReviewRepository reviewRepository;


    public AuthDTO register(RegisterDTO dto) {
        if (userRepository.findByUsernameOrEmail(dto.getUsername(), dto.getEmail()).isPresent()) {
            throw new UserAlreadyExistsException("Username oder E-Mail ist bereits vergeben!");
        }

        User user = User.builder()
                .username(dto.getUsername())
                .email(dto.getEmail())
                .password(passwordEncoder.encode(dto.getPassword()))
                .firstName(dto.getFirstName())
                .lastName(dto.getLastName())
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
        return userRepository.findByUsernameOrEmail(loginDTO.getEmail(), loginDTO.getEmail())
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

    /** Admin: Rolle eines Users ändern (z.B. USER -> ADMIN). */
    public UserResponseDTO changeUserRole(int userId, UserRole role) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new EntityNotFoundException("User nicht gefunden"));

        user.setUserRole(role);
        return convertUserToDto(userRepository.save(user));
    }

    /** Admin: User sperren (enabled=false) oder wieder aktivieren (enabled=true). */
    public UserResponseDTO setUserEnabled(int userId, boolean enabled) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new EntityNotFoundException("User nicht gefunden"));

        user.setEnabled(enabled);
        return convertUserToDto(userRepository.save(user));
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
        int reviewCount = (int) reviewRepository.countByRecipient_UserId(user.getUserId());
        Double avg = reviewRepository.findAverageRatingByRecipientId(user.getUserId());
        return new UserResponseDTO(
                user.getUserId(),
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                user.getUsername(),
                user.getProfilePicture(),
                user.getUserRole(),
                user.isEnabled(),
                reviewCount,
                avg != null ? avg : 0.0
        );
    }

    public UserResponseDTO updateUserProfile(int userId, UpdateUserDTO dto) {
        User existingUser = userRepository.findById(userId)
                .orElseThrow(() -> new EntityNotFoundException("User nicht gefunden"));

        existingUser.setFirstName(dto.getFirstName());
        existingUser.setLastName(dto.getLastName());
        existingUser.setUsername(dto.getUsername());
        existingUser.setProfilePicture(dto.getProfilePicture());

        return convertUserToDto(userRepository.save(existingUser));
    }
}