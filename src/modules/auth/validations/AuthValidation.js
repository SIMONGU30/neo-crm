const { body } = require("express-validator");

const registerValidation = [

    body("name")
        .notEmpty()
        .withMessage("El nombre es obligatorio.")
        .isLength({ min: 3 })
        .withMessage("El nombre debe tener mínimo 3 caracteres."),

    body("email")
        .isEmail()
        .withMessage("Debe ingresar un correo válido."),

    body("password")
        .isLength({ min: 6 })
        .withMessage("La contraseña debe tener mínimo 6 caracteres.")

];

module.exports = {
    registerValidation
}; 