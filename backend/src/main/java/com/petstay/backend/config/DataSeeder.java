package com.petstay.backend.config;

import com.petstay.backend.entity.Breed;
import com.petstay.backend.entity.PetType;
import com.petstay.backend.repositories.PetTypeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final PetTypeRepository petTypeRepository;

    @Override
    public void run(String... args) throws Exception {


        if (!petTypeRepository.existsByType("Hund")) {
            PetType dog = PetType.builder().type("Hund").build();

            List<String> dogBreedNames = List.of(
                    "Appenzeller Sennenhund", "Australian Shepherd", "Beagle", "Belgischer Schäferhund (Malinois)",
                    "Berner Sennenhund", "Bernhardiner", "Border Collie", "Boxer",
                    "Chihuahua", "Cocker Spaniel", "Dackel (Teckel)", "Dalmatiner",
                    "Deutsche Dogge", "Deutscher Schäferhund", "Deutscher Wachtelhund", "Dobermann",
                    "Englische Bulldogge", "Französische Bulldogge", "Golden Retriever", "Havaneser",
                    "Jack Russell Terrier", "Labrador Retriever", "Magyar Vizsla", "Malteser",
                    "Mops", "Pudel", "Rhodesian Ridgeback", "Rottweiler",
                    "Siberian Husky", "Weimaraner", "Yorkshire Terrier",
                    "Mischling", "Sonstige"
            );

            List<Breed> dogBreeds = dogBreedNames.stream()
                    .map(name -> Breed.builder().name(name).petType(dog).build())
                    .collect(Collectors.toList());

            dog.setBreeds(dogBreeds);
            petTypeRepository.save(dog);
        }

        if (!petTypeRepository.existsByType("Katze")) {
            PetType cat = PetType.builder().type("Katze").build();

            List<String> catBreedNames = List.of(
                    "Abessinier", "Bengal", "Birma (Heilige Birma)", "Britisch Kurzhaar (BKH)",
                    "Britisch Langhaar (BLH)", "Burma", "Chartreux (Kartäuser)", "Devon Rex",
                    "Europäisch Kurzhaar", "Exotic Shorthair", "Main Coon", "Neva Masquerade",
                    "Norwegische Waldkatze", "Perser", "Ragdoll", "Russisch Blau",
                    "Savannah", "Schottische Faltohrkatze (Scottish Fold)", "Siamkatze", "Sibirische Katze",
                    "Somali", "Sphynx (Nacktkatze)", "Türkisch Angora", "Türkisch Van",
                    "Österreichische Hauskatze", "Stallkatze / Bauernhofkatze", "Sonstige"
            );

            List<Breed> catBreeds = catBreedNames.stream()
                    .map(name -> Breed.builder().name(name).petType(cat).build())
                    .collect(Collectors.toList());

            cat.setBreeds(catBreeds);
            petTypeRepository.save(cat);
        }
    }
}