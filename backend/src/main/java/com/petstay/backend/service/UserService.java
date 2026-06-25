package com.petstay.backend.service;

import com.petstay.backend.dto.request.CreateUserDTO;
import com.petstay.backend.dto.response.UserResponseDTO;
import com.petstay.backend.entity.User;
import com.petstay.backend.repositories.UserRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@AllArgsConstructor

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserResponseDTO createUser(CreateUserDTO createUserDTO) {
        User user = convertDtoToUser(createUserDTO);
        userRepository.save(user);
        return convertUserToDto(user);
    }

    public UserResponseDTO getUser(int userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new EntityNotFoundException("User konnte nicht gefunden werden"));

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
        user.setPassword(createUserDTO.getPassword());
        user.setProfilePicture(createUserDTO.getProfilePicture());
        user.setRole(createUserDTO.getRole());

        userRepository.save(user);

        return convertUserToDto(user);
    }


    public void deleteUser(int userId) {

        userRepository.findById(userId)
                .orElseThrow(() -> new EntityNotFoundException("User nicht gefunden"));

        userRepository.deleteById(userId);
    }


    public User convertDtoToUser(CreateUserDTO createUserDTO) {
        return User.builder()
                .firstName(createUserDTO.getFirstName())
                .lastName(createUserDTO.getLastName())
                .email(createUserDTO.getEmail())
                .profilePicture(createUserDTO.getProfilePicture())
                .role(createUserDTO.getRole())
                .build();
    }


    public UserResponseDTO convertUserToDto(User user) {
        return new UserResponseDTO(
                user.getUserId(),
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                user.getProfilePicture(),
                user.getRole()
        );
    }

}
