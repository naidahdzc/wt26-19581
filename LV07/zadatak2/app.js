const express = require('express');
const app = express();

const ponude = [
    { id: 1, naziv: 'Laptop', cijena: 1500 },
    { id: 2, naziv: 'Monitor', cijena: 350 },
    { id: 3, naziv: 'Tastatura', cijena: 80 },
    { id: 4, naziv: 'Mis', cijena: 40 }
];

/*
 * POCETNA (POGRESNA) IMPLEMENTACIJA - ruta s parametrom registrovana prije izvjestaja:
 *
 *   app.get('/ponude/:id', ...);        // hvata i /ponude/izvjestaj, id = 'izvjestaj'
 *   app.get('/ponude/izvjestaj', ...);  // nikad se ne izvrsi
 *
 * Express rute provjerava redom kojim su registrovane i izvrsava PRVU koja se poklapa.
 * ':id' se poklapa s bilo kojim segmentom putanje, pa i s rijecju 'izvjestaj'.
 * Handler za ':id' trazi ponudu s id = 'izvjestaj', ne nalazi je i vraca 404.
 */

// ISPRAVKA: specificna ruta (izvjestaj) se registruje PRIJE rute s parametrom
app.get('/ponude/izvjestaj', function (req, res) {
    const ukupnaVrijednost = ponude.reduce(function (zbir, p) { return zbir + p.cijena; }, 0);
    res.json({
        ukupanBrojPonuda: ponude.length,
        ukupnaVrijednost: ukupnaVrijednost
    });
});

app.get('/ponude/:id', function (req, res) {
    const id = Number(req.params.id); //pretvaranje teksta u broj
    const ponuda = ponude.find(function (p) { return p.id === id; });

    if (!ponuda) {
        return res.status(404).json({ greska: 'Ponuda sa id ' + req.params.id + ' ne postoji.' });
    }
    res.json(ponuda);
});

app.listen(8080, function () {
    console.log('Server pokrenut na http://localhost:8080');
});
