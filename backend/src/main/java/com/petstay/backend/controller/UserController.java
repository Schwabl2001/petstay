package com.petstay.backend.controller;

import com.petstay.backend.dto.request.ChangeRoleDTO;
import com.petstay.backend.dto.request.CreateUserDTO;
import com.petstay.backend.dto.request.SetEnabledDTO;
import com.petstay.backend.dto.request.UpdateUserDTO;
import com.petstay.backend.dto.response.UserResponseDTO;
import com.petstay.backend.entity.User;
import com.petstay.backend.service.UserService;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

import java.util.List;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    @PostMapping
    public ResponseEntity<UserResponseDTO> createUser(@Valid @RequestBody CreateUserDTO createUserDTO) {
        return new ResponseEntity<>(userService.createUser(createUserDTO), HttpStatus.CREATED);
    }

    @GetMapping("/{userId}")
    public ResponseEntity<UserResponseDTO> getUser(@PathVariable int userId) {
        return ResponseEntity.ok(userService.getUser(userId));
    }

    @GetMapping
    public ResponseEntity<List<UserResponseDTO>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @PutMapping("/{userId}")
    public ResponseEntity<UserResponseDTO> updateUser(@PathVariable int userId, @Valid @RequestBody UpdateUserDTO updateUserDTO) {
        return ResponseEntity.ok(userService.updateUserProfile(userId, updateUserDTO));
    }

    @DeleteMapping("/{userId}")
    public ResponseEntity<String> deleteUser(@PathVariable int userId) {
        try {
            userService.deleteUser(userId);
            return ResponseEntity.ok("User erfolgreich gelöscht");
        } catch (EntityNotFoundException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
        } catch (DataIntegrityViolationException e) {
            return new ResponseEntity<>(
                    "User kann nicht gelöscht werden, da noch Listings, Buchungen oder Bewertungen mit ihm verknüpft sind. Nutze stattdessen 'Sperren'.",
                    HttpStatus.CONFLICT
            );
        } catch (Exception e) {
            return new ResponseEntity<>("User konnte nicht gelöscht werden: " + e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    //Admin: Rolle eines Users ändern. Die eigene Rolle darf sich ein Admin nicht selbst ändern.
    @PatchMapping("/{userId}/role")
    public ResponseEntity<?> changeRole(
            @PathVariable int userId,
            @RequestBody ChangeRoleDTO dto,
            @AuthenticationPrincipal User currentUser
    ) {
        if (currentUser != null && currentUser.getUserId() == userId) {
            return new ResponseEntity<>("Du kannst deine eigene Rolle nicht ändern.", HttpStatus.BAD_REQUEST);
        }
        try {
            return ResponseEntity.ok(userService.changeUserRole(userId, dto.getRole()));
        } catch (EntityNotFoundException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
        } catch (Exception e) {
            return new ResponseEntity<>("Rolle konnte nicht geändert werden: " + e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    //Admin: User sperren/aktivieren.
    @PatchMapping("/{userId}/status")
    public ResponseEntity<?> setEnabled(@PathVariable int userId, @RequestBody SetEnabledDTO dto) {
        try {
            return ResponseEntity.ok(userService.setUserEnabled(userId, dto.isEnabled()));
        } catch (EntityNotFoundException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
        } catch (Exception e) {
            return new ResponseEntity<>("Status konnte nicht geändert werden: " + e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }
}