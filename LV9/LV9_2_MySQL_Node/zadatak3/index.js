const express = require('express');
const db = require('../db');

const app = express();

function napraviPregled(stavke) {
    const kategorije = {};
    let ukupnaKolicina = 0;

    stavke.forEach((s) => {
        if (!kategorije[s.kategorija]) {
            kategorije[s.kategorija] = { kategorija: s.kategorija, brojStavki: 0, kolicina: 0 };
        }
        kategorije[s.kategorija].brojStavki++;
        kategorije[s.kategorija].kolicina += s.kolicina;
        ukupnaKolicina += s.kolicina;
    });

    return {
        kategorije: Object.values(kategorije),
        ukupnoStavki: stavke.length,
        ukupnaKolicina: ukupnaKolicina
    };
}

app.get('/pregled', (req, res) => {
    db.query('SELECT id, naziv, kategorija, kolicina FROM stavka', (err, rows) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ poruka: 'Greška prilikom čitanja iz baze podataka.' });
        }
        if (rows.length === 0) {
            return res.json({ poruka: 'Evidencija je prazna, nema nijedne stavke.' });
        }
        res.json(napraviPregled(rows));
    });
});

app.listen(3000, () => {
    console.log('Zadatak 3: http://localhost:3000/pregled');
});
