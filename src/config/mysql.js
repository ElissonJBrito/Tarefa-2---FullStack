const mysql = require('mysql2/promise');

const conexao = mysql.createPool({
    host: 'localhost',
    user: 'elisson',
    password: '123456',
    database: 'loja_de_carros'
});

module.exports = conexao;