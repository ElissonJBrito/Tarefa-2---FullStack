const db = require('../config/mysql');
const Car = require('../models/carModel');

// Listar
async function getAllCars() {
    const [rows] = await db.query('SELECT * FROM cars');
    return rows.map(row => new Car(row.id, row.modelo, row.marca, row.ano));
}

// Buscar por id
async function getCarById(id) {
    const [rows] = await db.query('SELECT * FROM cars WHERE id = ?', [id]);
    if (!rows[0]) return null;
    const row = rows[0];
    return new Car(row.id, row.modelo, row.marca, row.ano);
}

// Criar
async function createCar(car) {
    const [result] = await db.query('INSERT INTO cars (modelo, marca, ano) VALUES (?, ?, ?)', [car.modelo, car.marca, car.ano]);
    return new Car(result.insertId, car.modelo, car.marca, car.ano);
}

// Atualizar
async function updateCar(id, car) {
    const [result] = await db.query('UPDATE cars SET modelo = ?, marca = ?, ano = ? WHERE id = ?', [car.modelo, car.marca, car.ano, id]);
    if (result.affectedRows === 0) return null;
    return new Car(id, car.modelo, car.marca, car.ano);
}

// Deletar
async function deleteCar(id) {
    const [result] = await db.query('DELETE FROM cars WHERE id = ?', [id]);
    return result.affectedRows > 0;
}

module.exports = { getAllCars, getCarById, createCar, updateCar, deleteCar };
    