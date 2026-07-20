-- ==========================================
-- 1. TIERARTEN (Pet Types)
-- ==========================================
-- Wir gehen davon aus, dass die IDs automatisch von 1 bis 6 vergeben werden.
INSERT INTO pet_types (type) VALUES ('Hund') ON CONFLICT DO NOTHING;            -- ID: 1
INSERT INTO pet_types (type) VALUES ('Katze') ON CONFLICT DO NOTHING;           -- ID: 2
INSERT INTO pet_types (type) VALUES ('Kaninchen') ON CONFLICT DO NOTHING;       -- ID: 3
INSERT INTO pet_types (type) VALUES ('Meerschweinchen') ON CONFLICT DO NOTHING; -- ID: 4
INSERT INTO pet_types (type) VALUES ('Vogel') ON CONFLICT DO NOTHING;           -- ID: 5
INSERT INTO pet_types (type) VALUES ('Fisch') ON CONFLICT DO NOTHING;           -- ID: 6

-- ==========================================
-- 2. RASSEN (Breeds)
-- ==========================================

-- --- HUNDE (pet_type_id = 1) ---
INSERT INTO breed (name, pet_type_id) VALUES ('Appenzeller Sennenhund', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Australian Shepherd', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Beagle', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Belgischer Schäferhund (Malinois)', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Berner Sennenhund', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Bernhardiner', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Border Collie', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Boxer', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Chihuahua', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Cocker Spaniel', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Dackel (Teckel)', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Dalmatiner', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Deutsche Dogge', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Deutscher Schäferhund', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Dobermann', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Englische Bulldogge', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Französische Bulldogge', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Golden Retriever', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Havaneser', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Jack Russell Terrier', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Labrador Retriever', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Magyar Vizsla', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Malteser', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Mops', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Pudel', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Rhodesian Ridgeback', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Rottweiler', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Siberian Husky', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Yorkshire Terrier', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Mischling (Hund)', 1) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Sonstige (Hund)', 1) ON CONFLICT DO NOTHING;

-- --- KATZEN (pet_type_id = 2) ---
INSERT INTO breed (name, pet_type_id) VALUES ('Abessinier', 2) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Bengal', 2) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Birma (Heilige Birma)', 2) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Britisch Kurzhaar (BKH)', 2) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Britisch Langhaar (BLH)', 2) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Burma', 2) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Chartreux (Kartäuser)', 2) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Europäisch Kurzhaar', 2) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Main Coon', 2) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Norwegische Waldkatze', 2) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Perser', 2) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Ragdoll', 2) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Russisch Blau', 2) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Savannah', 2) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Siamkatze', 2) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Sibirische Katze', 2) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Sphynx (Nacktkatze)', 2) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Österreichische Hauskatze', 2) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Stallkatze / Bauernhofkatze', 2) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Mischling (Katze)', 2) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Sonstige (Katze)', 2) ON CONFLICT DO NOTHING;

-- --- KANINCHEN (pet_type_id = 3) ---
INSERT INTO breed (name, pet_type_id) VALUES ('Farbenzwerg', 3) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Löwenköpfchen', 3) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Zwergwidder', 3) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Rexkaninchen', 3) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Angorakaninchen', 3) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Hermelin', 3) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Deutscher Riese', 3) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Mischling (Kaninchen)', 3) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Sonstige (Kaninchen)', 3) ON CONFLICT DO NOTHING;

-- --- MEERSCHWEINCHEN (pet_type_id = 4) ---
INSERT INTO breed (name, pet_type_id) VALUES ('Glatthaar', 4) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Rosettenmeerschweinchen', 4) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Peruaner', 4) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Rex', 4) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('US-Teddy', 4) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Lunkarya', 4) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Mischling (Meerschweinchen)', 4) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Sonstige (Meerschweinchen)', 4) ON CONFLICT DO NOTHING;

-- --- VÖGEL (pet_type_id = 5) ---
INSERT INTO breed (name, pet_type_id) VALUES ('Wellensittich', 5) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Nymphensittich', 5) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Kanarienvogel', 5) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Zebrafink', 5) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Graupapagei', 5) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Ara', 5) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Kakadu', 5) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Agaporniden (Unzertrennliche)', 5) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Sonstige (Vogel)', 5) ON CONFLICT DO NOTHING;

-- --- FISCHE (pet_type_id = 6) ---
INSERT INTO breed (name, pet_type_id) VALUES ('Guppy', 6) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Neonsalmler', 6) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Kampffisch (Betta)', 6) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Goldfisch', 6) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Skalar', 6) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Antennenwels', 6) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Diskusfisch', 6) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Platy', 6) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Molly', 6) ON CONFLICT DO NOTHING;
INSERT INTO breed (name, pet_type_id) VALUES ('Sonstige (Fisch)', 6) ON CONFLICT DO NOTHING;