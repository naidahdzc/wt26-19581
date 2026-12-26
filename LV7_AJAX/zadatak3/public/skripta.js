const poljeNaziv = document.getElementById("naziv");
const listaKategorija = document.getElementById("kategorija");
const dugme = document.getElementById("trazi");
const poruka = document.getElementById("poruka");
const rezultati = document.getElementById("rezultati");

function prikaziPoruku(tekst, jeGreska) {
    poruka.textContent = tekst;
    poruka.className = jeGreska ? "greska" : "";
}

function prikaziRezultate(zapisi) {
    if (zapisi.length === 0) {
        prikaziPoruku("Nema pronađenih rezultata.", false);
        return;
    }
    prikaziPoruku("Broj rezultata: " + zapisi.length, false);
    zapisi.forEach(function (zapis) {
        const stavka = document.createElement("li");
        stavka.textContent = zapis.naziv + " (" + zapis.kategorija + ")";
        rezultati.appendChild(stavka);
    });
}

function pretrazi() {
    const ajax = new XMLHttpRequest();
    // Vrijednosti se kodiraju jer mogu sadržavati razmake, &, č, ž...
    const url = "/pretraga?naziv=" + encodeURIComponent(poljeNaziv.value) +
        "&kategorija=" + encodeURIComponent(listaKategorija.value);

    dugme.disabled = true;
    rezultati.innerHTML = "";
    prikaziPoruku("Učitavanje...", false);

    ajax.onreadystatechange = function () {
        if (ajax.readyState !== 4) return;

        dugme.disabled = false;
        if (ajax.status === 200) {
            prikaziRezultate(JSON.parse(ajax.responseText));
        } else if (ajax.status === 0) {
            prikaziPoruku("Greška: server nije dostupan.", true);
        } else {
            prikaziPoruku("Greška pri pretrazi (status " + ajax.status + ").", true);
        }
    };

    ajax.open("GET", url, true);
    ajax.send();
}

dugme.addEventListener("click", pretrazi);
