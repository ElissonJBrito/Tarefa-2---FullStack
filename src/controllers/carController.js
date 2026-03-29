const carRepository = require('../repositories/carRepository');

async function fetchAllCars(req, res) {
    try {
        const cars = await carRepository.getAllCars();
        res.json(cars);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function fetchCarById(req, res) {
    try {
        const car = await carRepository.getCarById(req.params.id);
        if (!car) return res.status(404).json({ message: 'Carro não encontrado' });
        res.json(car);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function addNewCar(req, res) {
    try {
        const car = await carRepository.createCar(req.body);
        res.status(201).json(car);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function modifyCar(req, res) {
    try {
        const car = await carRepository.updateCar(req.params.id, req.body);
        if (!car) return res.status(404).json({ message: 'Carro não encontrado' });
        res.json(car);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function removeCar(req, res) {
    try {
        const result = await carRepository.deleteCar(req.params.id);
        if (!result) return res.status(404).json({ message: 'Carro não encontrado' });
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// aliases para bater com as rotas existentes
module.exports = {
    fetchAllCars,
    fetchCarById,
    addNewCar,
    modifyCar,
    removeCar,
    listCars: fetchAllCars,
    getCar: fetchCarById,
    createCar: addNewCar,
    updateCar: modifyCar,
    deleteCar: removeCar,
};
