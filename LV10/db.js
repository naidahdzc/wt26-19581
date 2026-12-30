const Sequelize = require('sequelize');

// podaci za XAMPP (root bez lozinke), promijeniti ako je drugacije
const sequelize = new Sequelize('wt_lv10', 'root', '', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false,
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    }
});

module.exports = sequelize;
