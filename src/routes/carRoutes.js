const express = require('express');
const router = express.Router();

const carController = require('../controllers/carController');
const validateCar = require('../middlewares/validateCar');

router.get('/cars', carController.listarCars);
router.get('/cars/:id', carController.buscarCarPorId);
router.post('/cars', validateCar, carController.criarCar);
router.put('/cars/:id', validateCar, carController.atualizarCar);
router.delete('/cars/:id', carController.deletarCar);

module.exports = router;
