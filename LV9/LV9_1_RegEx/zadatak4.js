// grupe: 1 - razmaci ispred for, 2 - inicijalizacija, 3 - uslov, 4 - korak, 5 - tijelo petlje
// u tijelu moze biti i jedan nivo zagrada, npr. if (...) { ... }
const regexFor = /([ \t]*)\bfor\s*\(([^;]*);([^;]*);([^{]*)\)\s*\{((?:[^{}]|\{[^{}]*\})*)\}/g;

function forUWhile(kod) {
    return kod.replace(regexFor, (sve, uvlaka, init, uslov, korak, tijelo) => {
        let rezultat = '';

        // for (;;) moze imati prazne dijelove
        if (init.trim() !== '') {
            rezultat += uvlaka + init.trim() + ';\n';
        }
        rezultat += uvlaka + 'while (' + (uslov.trim() || '1') + ') {';
        rezultat += tijelo.trimEnd() + '\n';

        if (korak.trim() !== '') {
            rezultat += uvlaka + '    ' + korak.trim() + ';\n';
        }
        rezultat += uvlaka + '}';
        return rezultat;
    });
}

document.getElementById('pretvori').addEventListener('click', () => {
    const kod = document.getElementById('ulaz').value;
    document.getElementById('izlaz').value = forUWhile(kod);
});
