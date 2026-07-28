const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const authModule = require("./modules/auth");

const app = express();

// Middlewares
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

app.use("/api/auth", authModule);

// Ruta principal
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "🚀 Bienvenido a la API de Neo CRM"
    });
});

module.exports = app;