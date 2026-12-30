const express = require('express');
const path = require('path');
const db = require('../db');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// svi artikli
app.get('/artikli', (req, res) => {
    db.query('SELECT id, naziv, kolicina FROM artikli', (err, rows) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ poruka: 'Greška u bazi podataka.' });
        }
        res.json(rows);
    });
});

// trenutna kolicina jednog artikla
app.get('/artikli/:id', (req, res) => {
    if (!/^\d+$/.test(req.params.id)) {
        return res.status(400).json({ poruka: 'Id mora biti broj.' });
    }

    db.query('SELECT id, naziv, kolicina FROM artikli WHERE id = ?', [req.params.id], (err, rows) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ poruka: 'Greška u bazi podataka.' });
        }
        if (rows.length === 0) {
            return res.status(404).json({ poruka: 'Artikal ne postoji.' });
        }
        res.json(rows[0]);
    });
});

app.post('/izdaj', (req, res) => {
    const id = req.body.id;
    const kolicina = req.body.kolicina;

    if (!Number.isInteger(id)) {
        return res.status(400).json({ poruka: 'Id mora biti cijeli broj.' });
    }
    if (!Number.isInteger(kolicina) || kolicina <= 0) {
        return res.status(400).json({ poruka: 'Količina mora biti pozitivan cijeli broj.' });
    }

    db.query('SELECT id FROM artikli WHERE id = ?', [id], (err, rows) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ poruka: 'Greška u bazi podataka.' });
        }
        if (rows.length === 0) {
            return res.status(404).json({ poruka: 'Artikal ne postoji.' });
        }

        // uslov kolicina >= ? je u samom UPDATE-u, da dva zahtjeva
        // u isto vrijeme ne bi mogla spustiti kolicinu ispod nule
        const upit = 'UPDATE artikli SET kolicina = kolicina - ? WHERE id = ? AND kolicina >= ?';
        db.query(upit, [kolicina, id, kolicina], (err, result) => {
            if (err) {
                console.log(err);
                return res.status(500).json({ poruka: 'Greška u bazi podataka.' });
            }
            // nijedan red nije promijenjen -> nema dovoljno na stanju
            if (result.affectedRows === 0) {
                return res.status(409).json({ poruka: 'Nema dovoljno artikala na zalihama.' });
            }
            res.json({ poruka: 'Artikal je uspješno izdat.' });
        });
    });
});

app.listen(3000, () => {
    console.log('Zadatak 1: http://localhost:3000');
});
