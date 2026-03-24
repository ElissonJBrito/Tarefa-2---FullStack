const express = require('express');
const router = express.Router();
const carController = require('../controllers/carController');
const validateCar = require('../middlewares/validateCar');

// GET - Listar todos os carros
router.get('/cars', carController.listCars);

// GET - Listar carros por id
router.get('/cars/:id', carController.getCar);

// POST - Criar um carro
router.post('/cars', validateCar, carController.createCar);

// PUT - Atualizar um carro
router.put('/cars/:id', validateCar, carController.updateCar);

// DELETE - Deletar um carro
router.delete('/cars/:id', carController.deleteCar);

module.exports = router;
