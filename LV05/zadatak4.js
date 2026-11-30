// Zadatak 4
const brojac = (function () {
  let vrijednost = 0;

  return {
    dodaj: function () {
      vrijednost += 1;
      return vrijednost;
    },
    resetuj: function () {
      vrijednost = 0;
    }
  };
})();

console.log(brojac.dodaj()); 
console.log(brojac.dodaj()); 
console.log(brojac.dodaj()); 
brojac.resetuj();
console.log(brojac.dodaj()); 
