const express = require("express");

const router = express.Router();

const authController = require("../controllers/AuthController");

const { registerValidation } = require("../validations/AuthValidation");

const validationError = require("../../../shared/errors/validationError");

router.get("/", (req, res) => {

    res.json({
        success: true,
        message: "Modulo Auth funcionando."
    });

});

router.post(
    "/register",
    registerValidation,
    validationError,
    authController.register
);

module.exports = router;