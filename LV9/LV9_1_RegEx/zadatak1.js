// Zadatak 1

// a) broj, pa _ i onda dva ili vise znakova
const regexBroj = /^\d+_.{2,}$/;

// b) datum u formatu dd-mm-yyyy
// dan 01-31, mjesec 01-12 (ne provjerava se koliko koji mjesec ima dana)
const regexDatum = /^(0[1-9]|[12]\d|3[01])-(0[1-9]|1[0-2])-\d{4}$/;

console.log('a) broj_znakovi');
const primjeriA = ['123_ab', '5_test123', '123_a', 'abc_ab', '123ab', '_ab'];
primjeriA.forEach((p) => {
    console.log(p, '->', regexBroj.test(p));
});

console.log('b) datum');
const primjeriB = ['25-12-2025', '01-01-2000', '32-01-2025', '10-13-2025', '1-1-2025', '10/10/2025'];
primjeriB.forEach((p) => {
    console.log(p, '->', regexDatum.test(p));
});
