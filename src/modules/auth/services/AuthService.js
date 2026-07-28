const authRepository = require("../repositories/AuthRepository");
const bcrypt = require("bcrypt");
const authRepository = require("../repositories/AuthRepository");

class AuthService {

    async register(userData) {

        const exists = await authRepository.findByEmail(userData.email);

        if (exists) {
            throw new Error("El correo ya está registrado.");
        }

        // Encriptar contraseña
        const hashedPassword = await bcrypt.hash(userData.password, 10);

        const user = await authRepository.create({
            ...userData,
            password: hashedPassword
        });

        return {
            success: true,
            message: "Usuario registrado correctamente.",
            data: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        };

    }

}

module.exports = new AuthService();

module.exports = new AuthService();     