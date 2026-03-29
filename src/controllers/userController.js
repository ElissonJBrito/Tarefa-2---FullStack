const userRepository = require('../repositories/userRepository');

async function fetchAllUsers(req, res) {
    try {
        const users = await userRepository.getAllUsers();
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function fetchUserById(req, res) {
    try {
        const user = await userRepository.getUserById(req.params.id);
        if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function addNewUser(req, res) {
    try {
        const user = await userRepository.createUser(req.body);
        res.status(201).json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function modifyUser(req, res) {
    try {
        const user = await userRepository.updateUser(req.params.id, req.body);
        if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function removeUser(req, res) {
    try {
        const result = await userRepository.deleteUser(req.params.id);
        if (!result) return res.status(404).json({ message: 'Usuário não encontrado' });
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = {
    fetchAllUsers,
    fetchUserById,
    addNewUser,
    modifyUser,
    removeUser,
    listUsers: fetchAllUsers,
    getUser: fetchUserById,
    createUser: addNewUser,
    updateUser: modifyUser,
    deleteUser: removeUser,
};
