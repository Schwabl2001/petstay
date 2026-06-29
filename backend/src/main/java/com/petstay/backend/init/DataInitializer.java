package com.petstay.backend.init;

import com.petstay.backend.entity.PetType;
import com.petstay.backend.repositories.PetTypeRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;


@Component //Ausführung bei Start von SpringBoot
public class DataInitializer implements CommandLineRunner {

    private final PetTypeRepository petTypeRepository;

    public DataInitializer(PetTypeRepository petTypeRepository) {
        this.petTypeRepository = petTypeRepository;
    }

    @Override
    public void run(String... args) {
        if (petTypeRepository.count() == 0) { //nur wenn es noch keine gespeicherten Tierarten gibt, werden diese gebuildet und gespeichert -> Verhinderung Duplikate
            petTypeRepository.save(PetType.builder().type("Hund").build());
            petTypeRepository.save(PetType.builder().type("Katze").build());
            petTypeRepository.save(PetType.builder().type("Kaninchen").build());
            petTypeRepository.save(PetType.builder().type("Meerschweinchen").build());
            petTypeRepository.save(PetType.builder().type("Vogel").build());
            petTypeRepository.save(PetType.builder().type("Fisch").build());
        }
    }
}
