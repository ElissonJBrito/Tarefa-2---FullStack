const mongoose = require('mongoose');

async function connectionMongoDB() {
    const uri = process.env.MONGO_URI || 'mongodb://localhost:27019/fullstack';

    try {
        await mongoose.connect(uri);
        console.log('MongoDB conectado');
    } catch (error) {
        console.error('Erro ao conectar no MongoDB:', error.message);
        throw error;
    }
}

module.exports = connectionMongoDB;
