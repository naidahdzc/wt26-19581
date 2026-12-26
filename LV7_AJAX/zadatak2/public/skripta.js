const dugme = document.getElementById("osvjezi");
let brojAktivnihZahtjeva = 0;

function postaviStatus(okvir, klasa, tekst) {
    const status = okvir.querySelector(".status");
    status.className = "status " + klasa;
    status.textContent = tekst;
}

// Svaki poziv ima svoj XMLHttpRequest i mijenja samo svoj okvir
function ucitajResurs(url, idOkvira) {
    const okvir = document.getElementById(idOkvira);
    const ajax = new XMLHttpRequest();

    brojAktivnihZahtjeva++;
    postaviStatus(okvir, "ucitavanje", "Učitavanje...");

    ajax.onreadystatechange = function () {
        if (ajax.readyState !== 4) return;

        if (ajax.status === 200) {
            const resurs = JSON.parse(ajax.responseText);
            okvir.querySelector("h2").textContent = resurs.naziv;
            okvir.querySelector(".podaci").textContent =
                "Slobodnih mjesta: " + resurs.slobodnaMjesta;
            postaviStatus(okvir, "uspjeh", "Podaci su uspješno učitani.");
        } else {
            okvir.querySelector(".podaci").textContent = "Nema podataka.";
            // status je 0 kada server uopšte nije dostupan
            const razlog = ajax.status === 0 ? "server nije dostupan" : "status " + ajax.status;
            postaviStatus(okvir, "greska", "Greška pri učitavanju (" + razlog + ").");
        }

        // Dugme se omogućava tek kada završe oba zahtjeva, uspješno ili s greškom
        brojAktivnihZahtjeva--;
        if (brojAktivnihZahtjeva === 0) {
            dugme.disabled = false;
        }
    };

    ajax.open("GET", url, true);
    ajax.send();
}

dugme.addEventListener("click", function () {
    dugme.disabled = true;
    ucitajResurs("/sala1", "resurs1");
    ucitajResurs("/sala2", "resurs2");
});
