package com.petstay.backend.repositories;

import com.petstay.backend.entity.Breed;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BreedRepository extends JpaRepository<Breed, Integer> {

    List<Breed> findByPetType_PetTypeId(int petTypeId);
}
