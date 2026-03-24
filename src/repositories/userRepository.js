const User = require('../models/userModel');

// Listar
async function getAllUsers() {
    return await User.find();
}

// Buscar por id
async function getUserById(id) {
    return await User.findById(id);
}

// Criar
async function createUser(userData) {
    const user = new User(userData);
    return await user.save();
}

// Atualizar
async function updateUser(id, userData) {
    return await User.findByIdAndUpdate(id, userData, { new: true });
}

// Deletar
async function deleteUser(id) {
    return await User.findByIdAndDelete(id);
}

module.exports = { getAllUsers, getUserById, createUser, updateUser, deleteUser };
