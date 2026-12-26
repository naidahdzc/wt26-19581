# WT LV7 (2. dio) - AJAX

Potreban je Node.js 18 ili noviji. U ovom folderu jednom pokrenuti:

    npm install

Zatim pokrenuti željeni zadatak i otvoriti stranicu u browseru:

| Zadatak | Komanda | Adresa |
|---|---|---|
| 1 - kartice | `npm run zadatak1` | http://localhost:3001/index.html |
| 2 - stanje dvije sale | `npm run zadatak2` | http://localhost:3002/index.html |
| 3 - pretraga kataloga | `npm run zadatak3` | http://localhost:3003/index.html |

Server se zaustavlja sa Ctrl+C.

## Provjera poruka o grešci

Otvoriti stranicu, zaustaviti server (Ctrl+C) i kliknuti na dugme ili karticu.
Za grešku samo jedne sale u zadatku 2, u `zadatak2/public/skripta.js`
privremeno promijeniti `/sala2` u nepostojeću rutu, npr. `/sala9`.
