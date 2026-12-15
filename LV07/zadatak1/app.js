const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const IMENIK = path.join(__dirname, 'imenik.txt');

// Omogucava citanje podataka poslanih iz HTML forme i JSON podataka
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

function escapeHtml(s) {
    return String(s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// GET /unos -> vraca formu
app.get('/unos', function (req, res) {
    res.sendFile(path.join(__dirname, 'forma.html'));
});

// POST / -> upis u imenik i prikaz HTML tabele svih zapisa
app.post('/', function (req, res) {
    const tijelo = req.body || {};

    const novaLinija = [tijelo.ime, tijelo.prezime, tijelo.adresa, tijelo.broj_telefona].join(',');

    fs.appendFile(IMENIK, novaLinija + '\r\n', function (err) {
        if (err) {
            res.status(500).send('Upis nije uspio.');
            return;
        }

        fs.readFile(IMENIK, 'utf8', function (err, data) {
            if (err) {
                res.status(500).send('Citanje imenika nije uspjelo.');
                return;
            }

            const linije = data.split(/\r?\n/).filter(function (l) { return l.trim() !== ''; });

            let redovi = '';
            linije.forEach(function (linija) {
                const polja = linija.split(',');
                redovi += '<tr>' + polja.map(function (p) {
                    return '<td>' + escapeHtml(p) + '</td>';
                }).join('') + '</tr>\n';
            });

            res.send(
                '<!DOCTYPE html><html lang="bs"><head><meta charset="UTF-8"><title>Imenik</title>' +
                '<style>table{border-collapse:collapse}td,th{border:1px solid #333;padding:6px 12px}</style></head><body>' +
                '<h1>Imenik</h1>' +
                '<table><tr><th>Ime</th><th>Prezime</th><th>Adresa</th><th>Broj telefona</th></tr>\n' +
                redovi +
                '</table><p><a href="/unos">Novi unos</a></p></body></html>'
            );
        });
    });
});

app.listen(8080, function () {
    console.log('Server pokrenut na http://localhost:8080');
});
