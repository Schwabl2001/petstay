package com.petstay.backend.repositories;

import com.petstay.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.OptionalInt;

public interface UserCrudRepository extends JpaRepository <User, Integer> {

    Optional<User> findByUsernameOrEmail(String username, String email);
}
