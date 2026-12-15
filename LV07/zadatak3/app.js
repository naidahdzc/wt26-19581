const express = require('express');
const path = require('path');
const app = express();

const PRAG_MINUTA = 60; // trajanje manje od praga = kratka, inace duga

// Obrada oba formata: application/json i application/x-www-form-urlencoded
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', function (req, res) {
    res.sendFile(path.join(__dirname, 'forma.html'));
});

app.post('/procjena', function (req, res) {
    const tijelo = req.body || {};
    const naziv = typeof tijelo.naziv === 'string' ? tijelo.naziv.trim() : '';

    if (naziv === '') {
        return res.status(400).json({ greska: 'Naziv aktivnosti je obavezan.' });
    }

    // Forma salje string, JSON moze poslati broj ili string -> uvijek pretvaramo u broj
    const sirovo = tijelo.trajanje;
    const trajanje = (typeof sirovo === 'string' && sirovo.trim() === '') ? NaN : Number(sirovo);

    if (!Number.isFinite(trajanje) || trajanje <= 0) {
        return res.status(400).json({ greska: 'Trajanje mora biti pozitivan, konacan broj.' });
    }

    const oznaka = trajanje < PRAG_MINUTA ? 'kratka' : 'duga';
    res.json({ naziv: naziv, oznaka: oznaka });
});

// Neispravan JSON -> 400 umjesto stack trace-a
app.use(function (err, req, res, next) {
    if (err && err.type === 'entity.parse.failed') {
        return res.status(400).json({ greska: 'Neispravan JSON.' });
    }
    next(err);
});

app.listen(8080, function () {
    console.log('Server pokrenut na http://localhost:8080');
});
