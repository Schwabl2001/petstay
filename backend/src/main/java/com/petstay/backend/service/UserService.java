package com.petstay.backend.service;

import com.petstay.backend.dto.request.CreateUserDTO;
import com.petstay.backend.dto.response.UserResponseDTO;
import com.petstay.backend.entity.User;
import com.petstay.backend.repositories.UserRepository;
import jakarta.persistence.Column;
import jakarta.persistence.EntityNotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

@AllArgsConstructor

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserResponseDTO createUser (CreateUserDTO createUserDTO) {
        User user = convertDtoToUser(createUserDTO);
        userRepository.save(user);
        return convertUserToDto(user);
    }

    public UserResponseDTO getUser(int userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(()->
                        new EntityNotFoundException("User konnte nicht gefunden werden"));

        return convertUserToDto(user);
    }

/*
    public void deleteUser(int userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new EntityNotFoundException("User nicht gefunden"));


    }
*/



    public User convertDtoToUser (CreateUserDTO createUserDTO) {
        return User.builder()
                .firstName(createUserDTO.getFirstName())
                .lastName(createUserDTO.getLastName())
                .email(createUserDTO.getEmail())
                .profilePicture(createUserDTO.getProfilePicture())
                .role(createUserDTO.getRole())
                .build();
    }


    public UserResponseDTO convertUserToDto (User user) {
        return new UserResponseDTO(
                user.getUserId(),
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                user.getPassword(),
                user.getRole()
        );
    }

}
