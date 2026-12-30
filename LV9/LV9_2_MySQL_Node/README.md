# LV9 - MySQL i Node

1. Pokrenuti MySQL u XAMPP-u
2. U phpMyAdmin uvesti `baza.sql` (Import)
3. Po potrebi promijeniti korisnika i lozinku u `db.js`
4. `npm install`
5. Pokrenuti zadatak (jedan po jedan, svi koriste port 3000):
   - `npm run zadatak1` - http://localhost:3000
   - `npm run zadatak2` - http://localhost:3000
   - `npm run zadatak3` - http://localhost:3000/pregled

## Zadatak 2 - zašto CSS nije dovoljan

CSS samo sakrije podatke na ekranu, ali ih je server već poslao u browser. Svako ih
može vidjeti u Network tabu, u Inspect-u ili ako direktno otvori `/prijave`. Zato se
iz baze uzimaju samo `id` i `naziv`, pa kontakt i napomena nikad ne napuste server.
