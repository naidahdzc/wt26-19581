// grupa 1 - slova, grupa 2 - prve dvije cifre, grupa 3 - zadnje dvije cifre
const regexOznaka = /\[([A-Z]{3})-(\d{2})(\d{2})\]/g;

function pronadjiOznake(tekst) {
    // match vraca null ako nema nista
    return tekst.match(regexOznaka) || [];
}

function maskiraj(tekst, nacin) {
    if (nacin === 'sve') {
        return tekst.replace(regexOznaka, '[$1-****]');
    }
    return tekst.replace(regexOznaka, '[$1-**$3]');
}

document.getElementById('dugme').addEventListener('click', () => {
    const tekst = document.getElementById('biljeska').value;
    const nacin = document.querySelector('input[name="nacin"]:checked').value;

    const oznake = pronadjiOznake(tekst);

    document.getElementById('oznake').textContent = oznake.length > 0 ? oznake.join(', ') : 'nema oznaka';
    document.getElementById('rezultat').textContent = maskiraj(tekst, nacin);
});
