const express = require("express");
const path = require("path");

const app = express();
const PORT = 3002;

app.use(express.static(path.join(__dirname, "public")));

function slucajniBroj(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Odgovor se šalje sa slučajnim kašnjenjem (0.5 - 3 s), da se vidi
// da odgovori mogu stići različitim redoslijedom.
function posaljiSaKasnjenjem(res, podaci) {
    setTimeout(function () {
        res.json(podaci);
    }, slucajniBroj(500, 3000));
}

// Broj slobodnih mjesta je simuliran slučajnom vrijednošću
app.get("/sala1", function (req, res) {
    posaljiSaKasnjenjem(res, { naziv: "Sala 1", slobodnaMjesta: slucajniBroj(0, 60) });
});

app.get("/sala2", function (req, res) {
    posaljiSaKasnjenjem(res, { naziv: "Sala 2", slobodnaMjesta: slucajniBroj(0, 30) });
});

app.listen(PORT, function () {
    console.log("Zadatak 2: http://localhost:" + PORT + "/index.html");
});
