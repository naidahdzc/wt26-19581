const express = require("express");
const path = require("path");

const app = express();
const PORT = 3001;

// Sve datoteke iz foldera public dostupne su direktno, npr. /stranica1.html
app.use(express.static(path.join(__dirname, "public")));

app.listen(PORT, function () {
    console.log("Zadatak 1: http://localhost:" + PORT + "/index.html");
});
