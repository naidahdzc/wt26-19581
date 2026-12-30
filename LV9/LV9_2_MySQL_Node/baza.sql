SET NAMES utf8mb4;
CREATE DATABASE IF NOT EXISTS wt_lv9 CHARACTER SET utf8mb4;
USE wt_lv9;

-- Zadatak 1
DROP TABLE IF EXISTS artikli;
CREATE TABLE artikli (
    id INT AUTO_INCREMENT PRIMARY KEY,
    naziv VARCHAR(100) NOT NULL,
    kolicina INT UNSIGNED NOT NULL DEFAULT 0
);

INSERT INTO artikli (naziv, kolicina) VALUES
('Tastatura', 10),
('Miš', 25),
('Monitor', 3),
('Slušalice', 0),
('USB kabl', 50);

-- Zadatak 2
DROP TABLE IF EXISTS prijave;
CREATE TABLE prijave (
    id INT AUTO_INCREMENT PRIMARY KEY,
    naziv VARCHAR(100) NOT NULL,
    kontakt VARCHAR(100) NOT NULL,
    internaNapomena VARCHAR(255)
);

INSERT INTO prijave (naziv, kontakt, internaNapomena) VALUES
('Ne radi rasvjeta u hodniku', 'amar@example.com', 'Zvati majstora tek sljedeće sedmice'),
('Pokvaren projektor u sali 1', 'lejla@example.com', 'Garancija istekla'),
('Spor internet u laboratoriji', 'tarik@example.com', 'Korisnik se već žalio 3 puta');

-- Zadatak 3
DROP TABLE IF EXISTS stavka;
CREATE TABLE stavka (
    id INT AUTO_INCREMENT PRIMARY KEY,
    naziv VARCHAR(100) NOT NULL,
    kategorija VARCHAR(50) NOT NULL,
    kolicina INT NOT NULL
);

INSERT INTO stavka (naziv, kategorija, kolicina) VALUES
('Jabuka', 'Voće', 20),
('Banana', 'Voće', 15),
('Kruška', 'Voće', 8),
('Mrkva', 'Povrće', 30),
('Krompir', 'Povrće', 50),
('Mlijeko', 'Mliječni proizvodi', 12),
('Sir', 'Mliječni proizvodi', 5);
