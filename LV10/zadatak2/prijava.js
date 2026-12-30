const Sequelize = require('sequelize');
const sequelize = require('../db');

const Prijava = sequelize.define('prijava', {
    naziv: {
        type: Sequelize.STRING(100),
        allowNull: false
    },
    kontakt: {
        type: Sequelize.STRING(100),
        allowNull: false
    },
    internaNapomena: Sequelize.STRING
}, {
    tableName: 'prijave',
    timestamps: false
});

module.exports = Prijava;
