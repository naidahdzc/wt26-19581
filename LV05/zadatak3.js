// Zadatak 3
function napraviResurs(pocetnaKolicina) {
  let kolicina =
    typeof pocetnaKolicina === "number" && Number.isFinite(pocetnaKolicina) && pocetnaKolicina > 0
      ? pocetnaKolicina
      : 0;

  return {
   
    potrosi: function (k) {
      if (typeof k !== "number" || !Number.isFinite(k) || k < 0 || k > kolicina) {
        return false;
      }
      kolicina -= k;
      return true;
    },
    preostalo: function () {
      return kolicina;
    }
  };
}

const papir = napraviResurs(100);
const minute = napraviResurs(30);

console.log(papir.potrosi(40));  
console.log(papir.preostalo());  
console.log(papir.potrosi(70)); 
console.log(papir.potrosi(-5));  
console.log(papir.preostalo());  

console.log(minute.preostalo()); 
console.log(minute.potrosi(30)); 
console.log(minute.preostalo()); 
console.log(papir.preostalo());  

console.log(papir.kolicina);     