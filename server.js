require("dotenv").config();

const app = require("./src/app");

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("==================================");
    console.log("🚀 NEO CRM API");
    console.log(`Servidor ejecutándose en el puerto ${PORT}`);
    console.log("==================================");
});