package com.petstay.backend.controller;

import com.petstay.backend.dto.request.CreateUserDTO;
import com.petstay.backend.dto.response.UserResponseDTO;
import com.petstay.backend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RequiredArgsConstructor


@RestController
@RequestMapping("api/user")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    private final UserService userService;

    @PostMapping
    public ResponseEntity<UserResponseDTO> createUser (@RequestBody CreateUserDTO createUserDTO) {
        return new ResponseEntity<>(userService.createUser(createUserDTO), HttpStatus.OK);
    }

    @GetMapping ("{userId}")
    public ResponseEntity<UserResponseDTO> getUser (@PathVariable int userId) {
        return new ResponseEntity<>(userService.getUser(userId), HttpStatus.OK);
    }

    @GetMapping
    public ResponseEntity<List<UserResponseDTO>> getAllUsers() {
        return new ResponseEntity<>(userService.getAllUsers(), HttpStatus.OK);
    }

    @PutMapping("{userId}")
    public ResponseEntity<UserResponseDTO> updateUser(@PathVariable int userId, @RequestBody CreateUserDTO createUserDTO) {
        return new ResponseEntity<>(userService.updateUser(userId, createUserDTO), HttpStatus.OK);
    }

    @DeleteMapping ("{userId}")
    public ResponseEntity<String> deleteUser (@PathVariable int userId) {
        userService.deleteUser(userId);
        return ResponseEntity.ok("User erfolgreich gelöscht");
    }

}
