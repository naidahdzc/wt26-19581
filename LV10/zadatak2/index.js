const express = require('express');
const path = require('path');
const Prijava = require('./prijava');

const app = express();

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// samo Prijava.findAll() bi vratio sve kolone (kao SELECT *),
// zato se u attributes navode samo javne
app.get('/prijave', async (req, res) => {
    try {
        const prijave = await Prijava.findAll({ attributes: ['id', 'naziv'] });
        res.json(prijave);
    } catch (err) {
        console.log(err);
        res.status(500).json({ poruka: 'Greška u bazi podataka.' });
    }
});

app.get('/prijave/:id', async (req, res) => {
    if (!/^\d+$/.test(req.params.id)) {
        return res.status(400).json({ poruka: 'Id mora biti broj.' });
    }

    try {
        const prijava = await Prijava.findByPk(req.params.id, { attributes: ['id', 'naziv'] });
        if (!prijava) {
            return res.status(404).json({ poruka: 'Prijava ne postoji.' });
        }
        res.json(prijava);
    } catch (err) {
        console.log(err);
        res.status(500).json({ poruka: 'Greška u bazi podataka.' });
    }
});

async function pokreni() {
    await Prijava.sync();

    if (await Prijava.count() === 0) {
        await Prijava.bulkCreate([
            { naziv: 'Ne radi rasvjeta u hodniku', kontakt: 'amar@example.com', internaNapomena: 'Zvati majstora tek sljedeće sedmice' },
            { naziv: 'Pokvaren projektor u sali 1', kontakt: 'lejla@example.com', internaNapomena: 'Garancija istekla' },
            { naziv: 'Spor internet u laboratoriji', kontakt: 'tarik@example.com', internaNapomena: 'Korisnik se već žalio 3 puta' }
        ]);
    }

    app.listen(3000, () => {
        console.log('Zadatak 2: http://localhost:3000');
    });
}

pokreni().catch((err) => console.log('Greška pri pokretanju:', err.message));
