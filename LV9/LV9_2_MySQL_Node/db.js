const mysql = require('mysql');

// podaci za XAMPP (root bez lozinke), promijeniti ako je drugacije
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'wt_lv9',
    charset: 'utf8mb4'
});

module.exports = pool;
