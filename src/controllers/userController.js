const userRepository = require('../repositories/userRepository');

// Listar
async function listUsers(req, res) {
    try {
        const users = await userRepository.getAllUsers();
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Buscar por id
async function getUser(req, res) {
    try {
        const user = await userRepository.getUserById(req.params.id);
        if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Criar
async function createUser(req, res) {
    try {
        const user = await userRepository.createUser(req.body);
        res.status(201).json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Atualizar
async function updateUser(req, res) {
    try {
        const user = await userRepository.updateUser(req.params.id, req.body);
        if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Deletar
async function deleteUser(req, res) {
    try {
        const result = await userRepository.deleteUser(req.params.id);
        if (!result) return res.status(404).json({ message: 'Usuário não encontrado' });
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = { listUsers, getUser, createUser, updateUser, deleteUser };