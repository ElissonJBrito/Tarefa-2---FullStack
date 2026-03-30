const carRepository = require('../repositories/carRepository');

async function listarCars(req, res) {
    try {
        const listaCars = await carRepository.buscarTodosCars();
        res.status(200).json(listaCars);
    } catch (erro) {
        res.status(500).json({
            message: 'Erro ao listar os carros',
            erro: erro.message
        });
    }
}

async function buscarCarPorId(req, res) {
    try {
        const id = req.params.id;
        const carEncontrado = await carRepository.buscarCarPorId(id);

        if (!carEncontrado) {
            return res.status(404).json({
                message: 'Carro não encontrado'
            });
        }

        res.status(200).json(carEncontrado);
    } catch (erro) {
        res.status(500).json({
            message: 'Erro ao buscar o carro',
            erro: erro.message
        });
    }
}

async function criarCar(req, res) {
    try {
        const dadosCar = req.body;
        const novoCar = await carRepository.criarCar(dadosCar);

        res.status(201).json({
            message: 'Carro criado com sucesso',
            car: novoCar
        });
    } catch (erro) {
        res.status(500).json({
            message: 'Erro ao criar o carro',
            erro: erro.message
        });
    }
}

async function atualizarCar(req, res) {
    try {
        const id = req.params.id;
        const dadosAtualizados = req.body;

        const carAtualizado = await carRepository.atualizarCar(id, dadosAtualizados);

        if (!carAtualizado) {
            return res.status(404).json({
                message: 'Carro não encontrado'
            });
        }

        res.status(200).json({
            message: 'Carro atualizado com sucesso',
            car: carAtualizado
        });
    } catch (erro) {
        res.status(500).json({
            message: 'Erro ao atualizar o carro',
            erro: erro.message
        });
    }
}

async function deletarCar(req, res) {
    try {
        const id = req.params.id;
        const foiDeletado = await carRepository.deletarCar(id);

        if (!foiDeletado) {
            return res.status(404).json({
                message: 'Carro não encontrado'
            });
        }

        res.status(200).json({
            message: 'Carro deletado com sucesso'
        });
    } catch (erro) {
        res.status(500).json({
            message: 'Erro ao deletar o carro',
            erro: erro.message
        });
    }
}

module.exports = {
    listarCars,
    buscarCarPorId,
    criarCar,
    atualizarCar,
    deletarCar
};
