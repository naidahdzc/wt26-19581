let forma, naslov, opis, kategorija, sacuvaj, obrisi, poruka;

window.onload = function () {
  forma = document.getElementById("forma");
  naslov = document.getElementById("naslov");
  opis = document.getElementById("opis");
  kategorija = document.getElementById("kategorija");
  sacuvaj = document.getElementById("sacuvaj");
  obrisi = document.getElementById("obrisi");
  poruka = document.getElementById("poruka");

  // Pri otvaranju stranice dohvati nacrt iz sesije
  posaljiZahtjev("GET", null, function (odgovor) {
    if (odgovor.postoji) {
      popuniFormu(odgovor.nacrt);
    }
  });

  forma.addEventListener("submit", function (event) {
    event.preventDefault(); // bez ovoga bi se stranica ponovo učitala

    posaljiZahtjev("POST", {
      naslov: naslov.value,
      opis: opis.value,
      kategorija: kategorija.value
    });
  });

  obrisi.addEventListener("click", function () {
    posaljiZahtjev("DELETE", null, function () {
      forma.reset();
    });
  });
};

function popuniFormu(nacrt) {
  naslov.value = nacrt.naslov;
  opis.value = nacrt.opis;
  kategorija.value = nacrt.kategorija;
}

function ispisi(tekst, uspjeh) {
  poruka.textContent = tekst;
  poruka.className = uspjeh ? "uspjeh" : "greska";
}

// Zajednička funkcija za sva tri zahtjeva na /nacrt.
// fnUspjeh se poziva samo ako je server odgovorio statusom 200.
function posaljiZahtjev(metoda, podaci, fnUspjeh) {
  const ajax = new XMLHttpRequest();

  // Dok zahtjev traje, dugmad su isključena
  sacuvaj.disabled = true;
  obrisi.disabled = true;

  ajax.onreadystatechange = function () {
    if (ajax.readyState !== 4) return;

    sacuvaj.disabled = false;
    obrisi.disabled = false;

    let odgovor;
    try {
      odgovor = JSON.parse(ajax.responseText);
    } catch (e) {
      ispisi("Server nije dostupan ili je odgovor neispravan.", false);
      return;
    }

    const uspjeh = ajax.status === 200;
    if (uspjeh && fnUspjeh) fnUspjeh(odgovor);
    ispisi(odgovor.poruka, uspjeh);
  };

  ajax.open(metoda, "/nacrt", true);

  if (podaci) {
    ajax.setRequestHeader("Content-Type", "application/json");
    ajax.send(JSON.stringify(podaci));
  } else {
    ajax.send();
  }
}
