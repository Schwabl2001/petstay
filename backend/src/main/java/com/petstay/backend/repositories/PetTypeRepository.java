package com.petstay.backend.repositories;

import com.petstay.backend.entity.PetType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PetTypeRepository extends JpaRepository<PetType, Integer> {
    boolean existsByType(String type);
}
