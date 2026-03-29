const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');
const validateUser = require('../middlewares/validateUser');

router.get('/users', userController.fetchAllUsers);
router.get('/users/:id', userController.fetchUserById);
router.post('/users', validateUser, userController.addNewUser);
router.put('/users/:id', validateUser, userController.modifyUser);
router.delete('/users/:id', userController.removeUser);

module.exports = router;
