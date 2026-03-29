const express = require('express');
const router = express.Router();
const carController = require('../controllers/carController');
const validateCar = require('../middlewares/validateCar');

router.get('/cars', carController.fetchAllCars);
router.get('/cars/:id', carController.fetchCarById);
router.post('/cars', validateCar, carController.addNewCar);
router.put('/cars/:id', validateCar, carController.modifyCar);
router.delete('/cars/:id', carController.removeCar);

module.exports = router;
