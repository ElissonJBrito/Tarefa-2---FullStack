function validateCar(req, res, next) {
    const { modelo, marca, ano } = req.body;

    if (!modelo || !marca || !ano) {
        return res.status(400).json({
            message: 'Modelo, marca e ano são obrigatórios'
        });
    }

    next();
}

module.exports = validateCar;
