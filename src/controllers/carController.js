const carRepository = require('../repositories/carRepository');

// Listar
async function listCars(req, res) {
    try {
        const cars = await carRepository.getAllCars();
        res.json(cars);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Buscar por id
async function getCar(req, res) {
    try {
        const car = await carRepository.getCarById(req.params.id);
        if (!car) return res.status(404).json({ message: 'Carro não encontrado' });
        res.json(car);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Criar
async function createCar(req, res) {
    try {
        const car = await carRepository.createCar(req.body);
        res.status(201).json(car);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Atualizar
async function updateCar(req, res) {
    try {
        const car = await carRepository.updateCar(req.params.id, req.body);
        if (!car) return res.status(404).json({ message: 'Carro não encontrado' });
        res.json(car);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Deletar
async function deleteCar(req, res) {
    try {
        const result = await carRepository.deleteCar(req.params.id);
        if (!result) return res.status(404).json({ message: 'Carro não encontrado' });
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = { listCars, getCar, createCar, updateCar, deleteCar };