const conexao = require('../config/mysql');
const Car = require('../models/carModel');

async function buscarTodosCars() {
    const [registros] = await conexao.query('SELECT * FROM cars');

    return registros.map((item) => {
        return new Car(item.id, item.modelo, item.marca, item.ano);
    });
}

async function buscarCarPorId(id) {
    const [registros] = await conexao.query(
        'SELECT * FROM cars WHERE id = ?',
        [id]
    );

    if (registros.length === 0) {
        return null;
    }

    const item = registros[0];
    return new Car(item.id, item.modelo, item.marca, item.ano);
}

async function criarCar(dadosCar) {
    const comando = 'INSERT INTO cars (modelo, marca, ano) VALUES (?, ?, ?)';
    const valores = [dadosCar.modelo, dadosCar.marca, dadosCar.ano];

    const [resultado] = await conexao.query(comando, valores);

    return new Car(
        resultado.insertId,
        dadosCar.modelo,
        dadosCar.marca,
        dadosCar.ano
    );
}

async function atualizarCar(id, dadosCar) {
    const comando = 'UPDATE cars SET modelo = ?, marca = ?, ano = ? WHERE id = ?';
    const valores = [dadosCar.modelo, dadosCar.marca, dadosCar.ano, id];

    const [resultado] = await conexao.query(comando, valores);

    if (resultado.affectedRows === 0) {
        return null;
    }

    return new Car(id, dadosCar.modelo, dadosCar.marca, dadosCar.ano);
}

async function deletarCar(id) {
    const comando = 'DELETE FROM cars WHERE id = ?';

    const [resultado] = await conexao.query(comando, [id]);

    if (resultado.affectedRows === 0) {
        return false;
    }

    return true;
}

module.exports = {
    buscarTodosCars,
    buscarCarPorId,
    criarCar,
    atualizarCar,
    deletarCar
};
