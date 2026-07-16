-- ==========================================
-- 1. TIERARTEN (Pet Types)
-- ==========================================
-- Wir gehen davon aus, dass die IDs automatisch von 1 bis 6 vergeben werden.
INSERT INTO pet_types (type) VALUES ('Hund');            -- ID: 1
INSERT INTO pet_types (type) VALUES ('Katze');           -- ID: 2
INSERT INTO pet_types (type) VALUES ('Kaninchen');       -- ID: 3
INSERT INTO pet_types (type) VALUES ('Meerschweinchen'); -- ID: 4
INSERT INTO pet_types (type) VALUES ('Vogel');           -- ID: 5
INSERT INTO pet_types (type) VALUES ('Fisch');           -- ID: 6

-- ==========================================
-- 2. RASSEN (Breeds)
-- ==========================================

-- --- HUNDE (pet_type_id = 1) ---
INSERT INTO breed (name, pet_type_id) VALUES ('Appenzeller Sennenhund', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Australian Shepherd', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Beagle', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Belgischer Schäferhund (Malinois)', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Berner Sennenhund', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Bernhardiner', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Border Collie', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Boxer', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Chihuahua', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Cocker Spaniel', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Dackel (Teckel)', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Dalmatiner', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Deutsche Dogge', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Deutscher Schäferhund', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Dobermann', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Englische Bulldogge', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Französische Bulldogge', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Golden Retriever', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Havaneser', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Jack Russell Terrier', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Labrador Retriever', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Magyar Vizsla', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Malteser', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Mops', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Pudel', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Rhodesian Ridgeback', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Rottweiler', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Siberian Husky', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Yorkshire Terrier', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Mischling (Hund)', 1);
INSERT INTO breed (name, pet_type_id) VALUES ('Sonstige (Hund)', 1);

-- --- KATZEN (pet_type_id = 2) ---
INSERT INTO breed (name, pet_type_id) VALUES ('Abessinier', 2);
INSERT INTO breed (name, pet_type_id) VALUES ('Bengal', 2);
INSERT INTO breed (name, pet_type_id) VALUES ('Birma (Heilige Birma)', 2);
INSERT INTO breed (name, pet_type_id) VALUES ('Britisch Kurzhaar (BKH)', 2);
INSERT INTO breed (name, pet_type_id) VALUES ('Britisch Langhaar (BLH)', 2);
INSERT INTO breed (name, pet_type_id) VALUES ('Burma', 2);
INSERT INTO breed (name, pet_type_id) VALUES ('Chartreux (Kartäuser)', 2);
INSERT INTO breed (name, pet_type_id) VALUES ('Europäisch Kurzhaar', 2);
INSERT INTO breed (name, pet_type_id) VALUES ('Main Coon', 2);
INSERT INTO breed (name, pet_type_id) VALUES ('Norwegische Waldkatze', 2);
INSERT INTO breed (name, pet_type_id) VALUES ('Perser', 2);
INSERT INTO breed (name, pet_type_id) VALUES ('Ragdoll', 2);
INSERT INTO breed (name, pet_type_id) VALUES ('Russisch Blau', 2);
INSERT INTO breed (name, pet_type_id) VALUES ('Savannah', 2);
INSERT INTO breed (name, pet_type_id) VALUES ('Siamkatze', 2);
INSERT INTO breed (name, pet_type_id) VALUES ('Sibirische Katze', 2);
INSERT INTO breed (name, pet_type_id) VALUES ('Sphynx (Nacktkatze)', 2);
INSERT INTO breed (name, pet_type_id) VALUES ('Österreichische Hauskatze', 2);
INSERT INTO breed (name, pet_type_id) VALUES ('Stallkatze / Bauernhofkatze', 2);
INSERT INTO breed (name, pet_type_id) VALUES ('Mischling (Katze)', 2);
INSERT INTO breed (name, pet_type_id) VALUES ('Sonstige (Katze)', 2);

-- --- KANINCHEN (pet_type_id = 3) ---
INSERT INTO breed (name, pet_type_id) VALUES ('Farbenzwerg', 3);
INSERT INTO breed (name, pet_type_id) VALUES ('Löwenköpfchen', 3);
INSERT INTO breed (name, pet_type_id) VALUES ('Zwergwidder', 3);
INSERT INTO breed (name, pet_type_id) VALUES ('Rexkaninchen', 3);
INSERT INTO breed (name, pet_type_id) VALUES ('Angorakaninchen', 3);
INSERT INTO breed (name, pet_type_id) VALUES ('Hermelin', 3);
INSERT INTO breed (name, pet_type_id) VALUES ('Deutscher Riese', 3);
INSERT INTO breed (name, pet_type_id) VALUES ('Mischling (Kaninchen)', 3);
INSERT INTO breed (name, pet_type_id) VALUES ('Sonstige (Kaninchen)', 3);

-- --- MEERSCHWEINCHEN (pet_type_id = 4) ---
INSERT INTO breed (name, pet_type_id) VALUES ('Glatthaar', 4);
INSERT INTO breed (name, pet_type_id) VALUES ('Rosettenmeerschweinchen', 4);
INSERT INTO breed (name, pet_type_id) VALUES ('Peruaner', 4);
INSERT INTO breed (name, pet_type_id) VALUES ('Rex', 4);
INSERT INTO breed (name, pet_type_id) VALUES ('US-Teddy', 4);
INSERT INTO breed (name, pet_type_id) VALUES ('Lunkarya', 4);
INSERT INTO breed (name, pet_type_id) VALUES ('Mischling (Meerschweinchen)', 4);
INSERT INTO breed (name, pet_type_id) VALUES ('Sonstige (Meerschweinchen)', 4);

-- --- VÖGEL (pet_type_id = 5) ---
INSERT INTO breed (name, pet_type_id) VALUES ('Wellensittich', 5);
INSERT INTO breed (name, pet_type_id) VALUES ('Nymphensittich', 5);
INSERT INTO breed (name, pet_type_id) VALUES ('Kanarienvogel', 5);
INSERT INTO breed (name, pet_type_id) VALUES ('Zebrafink', 5);
INSERT INTO breed (name, pet_type_id) VALUES ('Graupapagei', 5);
INSERT INTO breed (name, pet_type_id) VALUES ('Ara', 5);
INSERT INTO breed (name, pet_type_id) VALUES ('Kakadu', 5);
INSERT INTO breed (name, pet_type_id) VALUES ('Agaporniden (Unzertrennliche)', 5);
INSERT INTO breed (name, pet_type_id) VALUES ('Sonstige (Vogel)', 5);

-- --- FISCHE (pet_type_id = 6) ---
INSERT INTO breed (name, pet_type_id) VALUES ('Guppy', 6);
INSERT INTO breed (name, pet_type_id) VALUES ('Neonsalmler', 6);
INSERT INTO breed (name, pet_type_id) VALUES ('Kampffisch (Betta)', 6);
INSERT INTO breed (name, pet_type_id) VALUES ('Goldfisch', 6);
INSERT INTO breed (name, pet_type_id) VALUES ('Skalar', 6);
INSERT INTO breed (name, pet_type_id) VALUES ('Antennenwels', 6);
INSERT INTO breed (name, pet_type_id) VALUES ('Diskusfisch', 6);
INSERT INTO breed (name, pet_type_id) VALUES ('Platy', 6);
INSERT INTO breed (name, pet_type_id) VALUES ('Molly', 6);
INSERT INTO breed (name, pet_type_id) VALUES ('Sonstige (Fisch)', 6);




-- ==========================================
-- 3. TRAIT (trait)
-- ==========================================

-- Hund (pet_type_id = 1)
INSERT INTO trait (name, pet_type_id) VALUES ('verspielt', 1);
INSERT INTO trait (name, pet_type_id) VALUES ('aktiv', 1);
INSERT INTO trait (name, pet_type_id) VALUES ('ruhig', 1);
INSERT INTO trait (name, pet_type_id) VALUES ('kinderfreundlich', 1);
INSERT INTO trait (name, pet_type_id) VALUES ('stubenrein', 1);
INSERT INTO trait (name, pet_type_id) VALUES ('verträglich mit anderen Hunden', 1);
INSERT INTO trait (name, pet_type_id) VALUES ('anhänglich', 1);
INSERT INTO trait (name, pet_type_id) VALUES ('verschmust', 1);
INSERT INTO trait (name, pet_type_id) VALUES ('gut erzogen', 1);
INSERT INTO trait (name, pet_type_id) VALUES ('wachsam', 1);

-- Katze (pet_type_id = 2)
INSERT INTO trait (name, pet_type_id) VALUES ('verschmust', 2);
INSERT INTO trait (name, pet_type_id) VALUES ('ruhig', 2);
INSERT INTO trait (name, pet_type_id) VALUES ('selbstständig', 2);
INSERT INTO trait (name, pet_type_id) VALUES ('stubenrein', 2);
INSERT INTO trait (name, pet_type_id) VALUES ('schüchtern', 2);
INSERT INTO trait (name, pet_type_id) VALUES ('verspielt', 2);
INSERT INTO trait (name, pet_type_id) VALUES ('neugierig', 2);
INSERT INTO trait (name, pet_type_id) VALUES ('anhänglich', 2);
INSERT INTO trait (name, pet_type_id) VALUES ('verträglich mit anderen Katzen', 2);
INSERT INTO trait (name, pet_type_id) VALUES ('kinderfreundlich', 2);

-- Kaninchen (pet_type_id = 3)
INSERT INTO trait (name, pet_type_id) VALUES ('zutraulich', 3);
INSERT INTO trait (name, pet_type_id) VALUES ('ruhig', 3);
INSERT INTO trait (name, pet_type_id) VALUES ('verspielt', 3);
INSERT INTO trait (name, pet_type_id) VALUES ('stubenrein', 3);
INSERT INTO trait (name, pet_type_id) VALUES ('neugierig', 3);
INSERT INTO trait (name, pet_type_id) VALUES ('anhänglich', 3);
INSERT INTO trait (name, pet_type_id) VALUES ('schüchtern', 3);
INSERT INTO trait (name, pet_type_id) VALUES ('verträglich mit anderen Kaninchen', 3);
INSERT INTO trait (name, pet_type_id) VALUES ('aktiv', 3);
INSERT INTO trait (name, pet_type_id) VALUES ('kinderfreundlich', 3);

-- Meerschweinchen (pet_type_id = 4)
INSERT INTO trait (name, pet_type_id) VALUES ('zutraulich', 4);
INSERT INTO trait (name, pet_type_id) VALUES ('ruhig', 4);
INSERT INTO trait (name, pet_type_id) VALUES ('verspielt', 4);
INSERT INTO trait (name, pet_type_id) VALUES ('neugierig', 4);
INSERT INTO trait (name, pet_type_id) VALUES ('anhänglich', 4);
INSERT INTO trait (name, pet_type_id) VALUES ('gesellig', 4);
INSERT INTO trait (name, pet_type_id) VALUES ('schüchtern', 4);
INSERT INTO trait (name, pet_type_id) VALUES ('kinderfreundlich', 4);
INSERT INTO trait (name, pet_type_id) VALUES ('aktiv', 4);
INSERT INTO trait (name, pet_type_id) VALUES ('verträglich mit anderen Meerschweinchen', 4);

-- Vogel (pet_type_id = 5)
INSERT INTO trait (name, pet_type_id) VALUES ('zutraulich', 5);
INSERT INTO trait (name, pet_type_id) VALUES ('laut', 5);
INSERT INTO trait (name, pet_type_id) VALUES ('ruhig', 5);
INSERT INTO trait (name, pet_type_id) VALUES ('verspielt', 5);
INSERT INTO trait (name, pet_type_id) VALUES ('neugierig', 5);
INSERT INTO trait (name, pet_type_id) VALUES ('gelehrig', 5);
INSERT INTO trait (name, pet_type_id) VALUES ('anhänglich', 5);
INSERT INTO trait (name, pet_type_id) VALUES ('gesellig', 5);
INSERT INTO trait (name, pet_type_id) VALUES ('schüchtern', 5);
INSERT INTO trait (name, pet_type_id) VALUES ('zahm', 5);

-- Fisch (pet_type_id = 6)
INSERT INTO trait (name, pet_type_id) VALUES ('pflegeleicht', 6);
INSERT INTO trait (name, pet_type_id) VALUES ('friedlich', 6);
INSERT INTO trait (name, pet_type_id) VALUES ('territorial', 6);
INSERT INTO trait (name, pet_type_id) VALUES ('gesellig', 6);
INSERT INTO trait (name, pet_type_id) VALUES ('aktiv', 6);
INSERT INTO trait (name, pet_type_id) VALUES ('ruhig', 6);
INSERT INTO trait (name, pet_type_id) VALUES ('farbenfroh', 6);
INSERT INTO trait (name, pet_type_id) VALUES ('scheu', 6);
INSERT INTO trait (name, pet_type_id) VALUES ('robust', 6);
INSERT INTO trait (name, pet_type_id) VALUES ('empfindlich', 6);


-- ==========================================
-- 4. DISTRICT (district)
-- ==========================================


INSERT INTO district (number, name) VALUES (1, 'Innere Stadt');
INSERT INTO district (number, name) VALUES (2, 'Leopoldstadt');
INSERT INTO district (number, name) VALUES (3, 'Landstraße');
INSERT INTO district (number, name) VALUES (4, 'Wieden');
INSERT INTO district (number, name) VALUES (5, 'Margareten');
INSERT INTO district (number, name) VALUES (6, 'Mariahilf');
INSERT INTO district (number, name) VALUES (7, 'Neubau');
INSERT INTO district (number, name) VALUES (8, 'Josefstadt');
INSERT INTO district (number, name) VALUES (9, 'Alsergrund');
INSERT INTO district (number, name) VALUES (10, 'Favoriten');
INSERT INTO district (number, name) VALUES (11, 'Simmering');
INSERT INTO district (number, name) VALUES (12, 'Meidling');
INSERT INTO district (number, name) VALUES (13, 'Hietzing');
INSERT INTO district (number, name) VALUES (14, 'Penzing');
INSERT INTO district (number, name) VALUES (15, 'Rudolfsheim-Fünfhaus');
INSERT INTO district (number, name) VALUES (16, 'Ottakring');
INSERT INTO district (number, name) VALUES (17, 'Hernals');
INSERT INTO district (number, name) VALUES (18, 'Währing');
INSERT INTO district (number, name) VALUES (19, 'Döbling');
INSERT INTO district (number, name) VALUES (20, 'Brigittenau');
INSERT INTO district (number, name) VALUES (21, 'Floridsdorf');
INSERT INTO district (number, name) VALUES (22, 'Donaustadt');
INSERT INTO district (number, name) VALUES (23, 'Liesing');