const Sequelize = require('sequelize');
const sequelize = require('../db');

const Artikal = sequelize.define('artikal', {
    naziv: {
        type: Sequelize.STRING(100),
        allowNull: false
    },
    kolicina: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0,
        validate: {
            min: 0
        }
    }
}, {
    tableName: 'artikli',
    timestamps: false
});

module.exports = Artikal;
