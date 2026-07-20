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


-- ==========================================
-- 4. TRAITS (Traits)
-- ==========================================

-- Hund (pet_type_id = 1)
INSERT INTO trait (name, pet_type_id) VALUES ('verspielt', 1) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('aktiv', 1) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('ruhig', 1) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('kinderfreundlich', 1) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('stubenrein', 1) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('verträglich mit anderen Hunden', 1) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('anhänglich', 1) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('verschmust', 1) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('gut erzogen', 1) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('wachsam', 1) ON CONFLICT DO NOTHING;

-- Katze (pet_type_id = 2)
INSERT INTO trait (name, pet_type_id) VALUES ('verschmust', 2) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('ruhig', 2) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('selbstständig', 2) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('stubenrein', 2) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('schüchtern', 2) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('verspielt', 2) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('neugierig', 2) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('anhänglich', 2) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('verträglich mit anderen Katzen', 2) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('kinderfreundlich', 2) ON CONFLICT DO NOTHING;

-- Kaninchen (pet_type_id = 3)
INSERT INTO trait (name, pet_type_id) VALUES ('zutraulich', 3) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('ruhig', 3) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('verspielt', 3) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('stubenrein', 3) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('neugierig', 3) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('anhänglich', 3) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('schüchtern', 3) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('verträglich mit anderen Kaninchen', 3) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('aktiv', 3) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('kinderfreundlich', 3) ON CONFLICT DO NOTHING;

-- Meerschweinchen (pet_type_id = 4)
INSERT INTO trait (name, pet_type_id) VALUES ('zutraulich', 4) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('ruhig', 4) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('verspielt', 4) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('neugierig', 4) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('anhänglich', 4) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('gesellig', 4) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('schüchtern', 4) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('kinderfreundlich', 4) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('aktiv', 4) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('verträglich mit anderen Meerschweinchen', 4) ON CONFLICT DO NOTHING;

-- Vogel (pet_type_id = 5)
INSERT INTO trait (name, pet_type_id) VALUES ('zutraulich', 5) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('laut', 5) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('ruhig', 5) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('verspielt', 5) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('neugierig', 5) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('gelehrig', 5) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('anhänglich', 5) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('gesellig', 5) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('schüchtern', 5) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('zahm', 5) ON CONFLICT DO NOTHING;

-- Fisch (pet_type_id = 6)
INSERT INTO trait (name, pet_type_id) VALUES ('pflegeleicht', 6) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('friedlich', 6) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('territorial', 6) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('gesellig', 6) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('aktiv', 6) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('ruhig', 6) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('farbenfroh', 6) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('scheu', 6) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('robust', 6) ON CONFLICT DO NOTHING;
INSERT INTO trait (name, pet_type_id) VALUES ('empfindlich', 6) ON CONFLICT DO NOTHING;


-- ==========================================
-- 4. DISTRICTS (Districts)
-- ==========================================

INSERT INTO district (number, name) VALUES (1, 'Innere Stadt') ON CONFLICT DO NOTHING;
INSERT INTO district (number, name) VALUES (2, 'Leopoldstadt') ON CONFLICT DO NOTHING;
INSERT INTO district (number, name) VALUES (3, 'Landstraße') ON CONFLICT DO NOTHING;
INSERT INTO district (number, name) VALUES (4, 'Wieden') ON CONFLICT DO NOTHING;
INSERT INTO district (number, name) VALUES (5, 'Margareten') ON CONFLICT DO NOTHING;
INSERT INTO district (number, name) VALUES (6, 'Mariahilf') ON CONFLICT DO NOTHING;
INSERT INTO district (number, name) VALUES (7, 'Neubau') ON CONFLICT DO NOTHING;
INSERT INTO district (number, name) VALUES (8, 'Josefstadt') ON CONFLICT DO NOTHING;
INSERT INTO district (number, name) VALUES (9, 'Alsergrund') ON CONFLICT DO NOTHING;
INSERT INTO district (number, name) VALUES (10, 'Favoriten') ON CONFLICT DO NOTHING;
INSERT INTO district (number, name) VALUES (11, 'Simmering') ON CONFLICT DO NOTHING;
INSERT INTO district (number, name) VALUES (12, 'Meidling') ON CONFLICT DO NOTHING;
INSERT INTO district (number, name) VALUES (13, 'Hietzing') ON CONFLICT DO NOTHING;
INSERT INTO district (number, name) VALUES (14, 'Penzing') ON CONFLICT DO NOTHING;
INSERT INTO district (number, name) VALUES (15, 'Rudolfsheim-Fünfhaus') ON CONFLICT DO NOTHING;
INSERT INTO district (number, name) VALUES (16, 'Ottakring') ON CONFLICT DO NOTHING;
INSERT INTO district (number, name) VALUES (17, 'Hernals') ON CONFLICT DO NOTHING;
INSERT INTO district (number, name) VALUES (18, 'Währing') ON CONFLICT DO NOTHING;
INSERT INTO district (number, name) VALUES (19, 'Döbling') ON CONFLICT DO NOTHING;
INSERT INTO district (number, name) VALUES (20, 'Brigittenau') ON CONFLICT DO NOTHING;
INSERT INTO district (number, name) VALUES (21, 'Floridsdorf') ON CONFLICT DO NOTHING;
INSERT INTO district (number, name) VALUES (22, 'Donaustadt') ON CONFLICT DO NOTHING;
INSERT INTO district (number, name) VALUES (23, 'Liesing') ON CONFLICT DO NOTHING;