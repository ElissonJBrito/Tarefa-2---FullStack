function validateCar(req, res, next) {
    const { modelo, marca, ano } = req.body;
    if (!modelo || !marca || !ano) {
        return res.status(400).json({ error: "Modelo, marca e ano são obrigatórios" });
    }
    next();
}

module.exports = validateCar;
