package com.petstay.backend.repositories;

import com.petstay.backend.entity.Trait;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TraitRepository extends JpaRepository<Trait, Integer> {
    List<Trait> findByPetType_PetTypeId(int petTypeId);

}
