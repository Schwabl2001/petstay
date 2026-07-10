package com.petstay.backend.controller;

import com.petstay.backend.dto.request.ChangeRoleDTO;
import com.petstay.backend.dto.request.CreateUserDTO;
import com.petstay.backend.dto.request.SetEnabledDTO;
import com.petstay.backend.dto.request.UpdateUserDTO;
import com.petstay.backend.dto.response.UserResponseDTO;
import com.petstay.backend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    @PostMapping
    public ResponseEntity<UserResponseDTO> createUser(@RequestBody CreateUserDTO createUserDTO) {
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
    public ResponseEntity<UserResponseDTO> updateUser(@PathVariable int userId, @RequestBody UpdateUserDTO updateUserDTO) {
        return ResponseEntity.ok(userService.updateUserProfile(userId, updateUserDTO));
    }

    @DeleteMapping("/{userId}")
    public ResponseEntity<String> deleteUser(@PathVariable int userId) {
        userService.deleteUser(userId);
        return ResponseEntity.ok("User erfolgreich gelöscht");
    }

    //Admin: Rolle eines Users ändern
    @PatchMapping("/{userId}/role")
    public ResponseEntity<UserResponseDTO> changeRole(@PathVariable int userId, @RequestBody ChangeRoleDTO dto) {
        return ResponseEntity.ok(userService.changeUserRole(userId, dto.getRole()));
    }

    //Admin: User sperren/aktivieren
    @PatchMapping("/{userId}/status")
    public ResponseEntity<UserResponseDTO> setEnabled(@PathVariable int userId, @RequestBody SetEnabledDTO dto) {
        return ResponseEntity.ok(userService.setUserEnabled(userId, dto.isEnabled()));
    }
}