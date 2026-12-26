const express = require("express");
const session = require("express-session");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

// Dozvoljene kategorije. Iz ove liste se pravi <select> u Pug-u,
// a ista lista služi i za provjeru na serveru.
const KATEGORIJE = ["Sport", "Kultura", "Edukacija", "Volontiranje"];

app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.json());
app.use(session({
  secret: "neka tajna sifra",
  resave: false,            // ne snimaj sesiju ako nije mijenjana
  saveUninitialized: false  // ne pravi sesiju dok se u nju nešto ne upiše
}));

// Stranica s formom
app.get("/", function (req, res) {
  res.render("nacrt", { kategorije: KATEGORIJE });
});

// Vraća nacrt iz sesije trenutnog korisnika
app.get("/nacrt", function (req, res) {
  if (!req.session.nacrt) {
    return res.json({
      postoji: false,
      nacrt: null,
      poruka: "Nema sačuvanog nacrta."
    });
  }

  res.json({
    postoji: true,
    nacrt: req.session.nacrt,
    poruka: "Učitan je prethodno sačuvani nacrt."
  });
});

// Provjerava podatke i čuva nacrt u sesiji
app.post("/nacrt", function (req, res) {
  const { naslov, opis, kategorija } = req.body || {};

  if (typeof naslov !== "string" || typeof opis !== "string") {
    return res.status(400).json({ poruka: "Naslov i opis moraju biti tekst." });
  }

  if (!KATEGORIJE.includes(kategorija)) {
    return res.status(400).json({ poruka: "Odaberite ispravnu kategoriju." });
  }

  req.session.nacrt = {
    naslov: naslov.trim(),
    opis: opis.trim(),
    kategorija: kategorija
  };

  res.json({ poruka: "Nacrt je uspješno sačuvan.", nacrt: req.session.nacrt });
});

// Briše samo nacrt, ne cijelu sesiju
app.delete("/nacrt", function (req, res) {
  delete req.session.nacrt;
  res.json({ poruka: "Nacrt je obrisan." });
});

// Ako tijelo zahtjeva nije ispravan JSON, i greška se vraća kao JSON
app.use(function (err, req, res, next) {
  res.status(err.status || 500).json({ poruka: "Greška pri obradi zahtjeva." });
});

app.listen(3000, function () {
  console.log("Server radi na http://localhost:3000");
});
