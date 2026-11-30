// Zadatak 1
function dodajDva(x) {
  return x + 2;
}

console.log(dodajDva(1)); 
console.log(dodajDva(2));  
console.log(dodajDva(10)); 

function jednom(callback) {
  let pozvano = false;
  let rezultat;

  return function (...args) {
    if (!pozvano) {
      rezultat = callback(...args);
      pozvano = true;
    }
    return rezultat;
  };
}

const jednomFunkcija = jednom(dodajDva);
console.log(jednomFunkcija(4));    
console.log(jednomFunkcija(10));   
console.log(jednomFunkcija(9001)); 
