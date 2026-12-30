// cijeli unos mora biti vrijeme, zato ^ i $
const regexVrijeme = /^([01]\d|2[0-3]):[0-5]\d$/;

// vrijeme u recenici: prije njega je pocetak ili razmak, a poslije razmak ili kraj
// (?=...) samo provjerava sta je iza, ne "trosi" razmak, pa radi i za "10:00 11:00"
const regexVremena = /(^|\s)(([01]\d|2[0-3]):[0-5]\d)(?=\s|$)/g;

function ispravnoVrijeme(unos) {
    return regexVrijeme.test(unos);
}

function pronadjiVremena(tekst) {
    const vremena = [];
    for (const m of tekst.matchAll(regexVremena)) {
        vremena.push(m[2]); // druga grupa je samo vrijeme, bez razmaka
    }
    return vremena;
}

document.getElementById('provjeri').addEventListener('click', () => {
    const unos = document.getElementById('pocetak').value;
    const poruka = document.getElementById('poruka');

    if (ispravnoVrijeme(unos)) {
        poruka.textContent = 'Vrijeme je ispravno.';
        poruka.style.color = 'green';
    } else {
        poruka.textContent = 'Vrijeme nije ispravno, format je HH:MM (00:00 - 23:59).';
        poruka.style.color = 'red';
    }
});

document.getElementById('pronadji').addEventListener('click', () => {
    const vremena = pronadjiVremena(document.getElementById('recenica').value);
    const lista = document.getElementById('lista');
    lista.innerHTML = '';

    document.getElementById('porukaVremena').textContent = 'Pronađeno vremena: ' + vremena.length;

    vremena.forEach((v) => {
        const li = document.createElement('li');
        li.textContent = v;
        lista.appendChild(li);
    });
});
