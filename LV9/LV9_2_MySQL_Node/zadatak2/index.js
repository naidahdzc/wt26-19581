const express = require('express');
const path = require('path');
const db = require('../db');

const app = express();

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

/*
// PRVA VERZIJA - vraca sve kolone, a na stranici su kontakt i napomena
// bili sakriveni sa display: none. Nije sigurno jer se svi podaci
// i dalje vide u Network tabu ili ako se direktno otvori /prijave
app.get('/prijave', (req, res) => {
    db.query('SELECT * FROM prijave', (err, rows) => {
        if (err) {
            return res.status(500).json({ poruka: 'Greška u bazi podataka.' });
        }
        res.json(rows);
    });
});
*/

// DRUGA VERZIJA - iz baze se uzimaju samo javne kolone
app.get('/prijave', (req, res) => {
    db.query('SELECT id, naziv FROM prijave', (err, rows) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ poruka: 'Greška u bazi podataka.' });
        }
        const prijave = rows.map((p) => ({ id: p.id, naziv: p.naziv }));
        res.json(prijave);
    });
});

app.get('/prijave/:id', (req, res) => {
    if (!/^\d+$/.test(req.params.id)) {
        return res.status(400).json({ poruka: 'Id mora biti broj.' });
    }

    db.query('SELECT id, naziv FROM prijave WHERE id = ?', [req.params.id], (err, rows) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ poruka: 'Greška u bazi podataka.' });
        }
        if (rows.length === 0) {
            return res.status(404).json({ poruka: 'Prijava ne postoji.' });
        }
        res.json({ id: rows[0].id, naziv: rows[0].naziv });
    });
});

app.listen(3000, () => {
    console.log('Zadatak 2: http://localhost:3000');
});
