class AuthController {

    async register(req, res) {

        res.status(201).json({
            success: true,
            message: "Usuario recibido correctamente",
            body: req.body
        });

    }

}

module.exports = new AuthController();