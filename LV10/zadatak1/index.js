const express = require('express');
const path = require('path');
const sequelize = require('../db');
const Artikal = require('./artikal');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// svi artikli
app.get('/artikli', async (req, res) => {
    try {
        const artikli = await Artikal.findAll();
        res.json(artikli);
    } catch (err) {
        console.log(err);
        res.status(500).json({ poruka: 'Greška u bazi podataka.' });
    }
});

// trenutna kolicina jednog artikla
app.get('/artikli/:id', async (req, res) => {
    if (!/^\d+$/.test(req.params.id)) {
        return res.status(400).json({ poruka: 'Id mora biti broj.' });
    }

    try {
        const artikal = await Artikal.findByPk(req.params.id);
        if (!artikal) {
            return res.status(404).json({ poruka: 'Artikal ne postoji.' });
        }
        res.json(artikal);
    } catch (err) {
        console.log(err);
        res.status(500).json({ poruka: 'Greška u bazi podataka.' });
    }
});

app.post('/izdaj', async (req, res) => {
    const id = req.body.id;
    const kolicina = req.body.kolicina;

    if (!Number.isInteger(id)) {
        return res.status(400).json({ poruka: 'Id mora biti cijeli broj.' });
    }
    if (!Number.isInteger(kolicina) || kolicina <= 0) {
        return res.status(400).json({ poruka: 'Količina mora biti pozitivan cijeli broj.' });
    }

    try {
        // lock zakljuca red dok se transakcija ne zavrsi, pa drugi zahtjev
        // za isti artikal ceka i onda procita vec umanjenu kolicinu
        const odgovor = await sequelize.transaction(async (t) => {
            const artikal = await Artikal.findByPk(id, { transaction: t, lock: t.LOCK.UPDATE });

            if (!artikal) {
                return { status: 404, poruka: 'Artikal ne postoji.' };
            }
            if (artikal.kolicina < kolicina) {
                return { status: 409, poruka: 'Nema dovoljno artikala na zalihama.' };
            }

            artikal.kolicina = artikal.kolicina - kolicina;
            await artikal.save({ transaction: t });
            return { status: 200, poruka: 'Artikal je uspješno izdat.' };
        });

        // ovdje je transakcija vec zavrsena, znaci upis je gotov
        res.status(odgovor.status).json({ poruka: odgovor.poruka });
    } catch (err) {
        console.log(err);
        res.status(500).json({ poruka: 'Greška u bazi podataka.' });
    }
});

async function pokreni() {
    await Artikal.sync();

    // testni podaci samo ako je tabela prazna
    if (await Artikal.count() === 0) {
        await Artikal.bulkCreate([
            { naziv: 'Tastatura', kolicina: 10 },
            { naziv: 'Miš', kolicina: 25 },
            { naziv: 'Monitor', kolicina: 3 },
            { naziv: 'Slušalice', kolicina: 0 },
            { naziv: 'USB kabl', kolicina: 50 }
        ]);
    }

    app.listen(3000, () => {
        console.log('Zadatak 1: http://localhost:3000');
    });
}

pokreni().catch((err) => console.log('Greška pri pokretanju:', err.message));
