// Zadatak 2


function napraviProfilStari() {
  let profil = { naziv: "Početni" };
  return {
    pregled: function () { return profil; },
    postaviNaziv: function (n) { profil.naziv = n; }
  };
}

const stari = napraviProfilStari();
const ref = stari.pregled();     
ref.naziv = "Hakovano";           
console.log(stari.pregled().naziv); 



function napraviProfil() {
  let profil = { naziv: "Početni", godina: 2024 };
  return {
    pregled: function () {
      return { naziv: profil.naziv, godina: profil.godina };
    },
    postaviNaziv: function (n) { profil.naziv = n; }
  };
}

const p = napraviProfil();
const kopija = p.pregled();
kopija.naziv = "Hakovano";
kopija.godina = 1999;
console.log(p.pregled()); 
p.postaviNaziv("Novi");
console.log(p.pregled()); 

/*
Razlika između privatnosti varijable i izlaganja reference:
Closure sakriva samu varijablu profil (izvana joj se ne može pristupiti po imenu ni
prepisati je). Međutim, ako metoda vrati referencu na objekat na koji ta varijabla
pokazuje, pozivalac dobija isti objekat i može mijenjati njegova svojstva, čime
indirektno mijenja privatno stanje. Privatna je varijabla, ali ne i objekat na koji
ukazuje ako se njegova referenca izloži. Zato se vraća kopija (novi objekat).
Napomena: ovo je plitka kopija; za ugniježđene objekte treba posebno razmotriti kopiranje.
*/
