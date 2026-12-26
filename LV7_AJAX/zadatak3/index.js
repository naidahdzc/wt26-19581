const express = require("express");
const path = require("path");

const app = express();
const PORT = 3003;

const katalog = [
    { naziv: "Laptop", kategorija: "Elektronika" },
    { naziv: "Monitor", kategorija: "Elektronika" },
    { naziv: "Bežične slušalice", kategorija: "Elektronika" },
    { naziv: "Uvod u JavaScript", kategorija: "Knjige" },
    { naziv: "Osnove baza podataka", kategorija: "Knjige" },
    { naziv: "Algoritmi i strukture podataka", kategorija: "Knjige" },
    { naziv: "Radni sto", kategorija: "Namještaj" },
    { naziv: "Uredska stolica", kategorija: "Namještaj" },
    { naziv: "Stolna lampa", kategorija: "Namještaj" },
    { naziv: "Fudbalska lopta", kategorija: "Sport" },
    { naziv: "Teniski reket", kategorija: "Sport" }
];

app.use(express.static(path.join(__dirname, "public")));

// Primjer: /pretraga?naziv=sto&kategorija=Sve
app.get("/pretraga", function (req, res) {
    const naziv = String(req.query.naziv || "").trim().toLowerCase();
    const kategorija = String(req.query.kategorija || "Sve");

    const rezultati = katalog.filter(function (zapis) {
        // includes("") je uvijek true, pa prazan naziv ne ograničava rezultate
        const odgovaraNaziv = zapis.naziv.toLowerCase().includes(naziv);
        const odgovaraKategorija = kategorija === "Sve" || zapis.kategorija === kategorija;
        return odgovaraNaziv && odgovaraKategorija;
    });

    // Kratko kašnjenje, da se na stranici vidi poruka o učitavanju
    setTimeout(function () {
        res.json(rezultati);
    }, 500);
});

app.listen(PORT, function () {
    console.log("Zadatak 3: http://localhost:" + PORT + "/index.html");
});
