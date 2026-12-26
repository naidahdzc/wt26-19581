const sadrzaj = document.getElementById("sadrzaj");
const linkovi = document.querySelectorAll("#meni a");
let trenutniZahtjev = null;

function ucitajStranicu(link) {
    const ajax = new XMLHttpRequest();
    trenutniZahtjev = ajax;

    linkovi.forEach(function (l) {
        l.classList.toggle("aktivna", l === link);
    });

    ajax.onreadystatechange = function () {
        if (ajax.readyState !== 4) return;
        // Ako je u međuvremenu kliknuta druga kartica, stari odgovor se ignoriše
        if (ajax !== trenutniZahtjev) return;

        if (ajax.status === 200) {
            sadrzaj.innerHTML = ajax.responseText;
        } else if (ajax.status === 404) {
            sadrzaj.textContent = "Greška: stranica nije pronađena.";
        } else {
            sadrzaj.textContent = "Greška: sadržaj nije moguće učitati.";
        }
    };

    ajax.open("GET", link.getAttribute("href"), true);
    ajax.send();
}

linkovi.forEach(function (link) {
    link.addEventListener("click", function (event) {
        event.preventDefault(); // sprečava uobičajeni odlazak na drugu stranicu
        ucitajStranicu(link);
    });
});

// Na početku se prikazuje prva kartica
ucitajStranicu(linkovi[0]);
