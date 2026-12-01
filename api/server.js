const { config, validarConfig } = require("./config/config");

validarConfig();

const app = require("./app");
const { connectDB } = require("./config/db");

async function start() {
  try {
    await connectDB();
    app.listen(config.port, () => {
      console.log(`Servidor en el puerto ${config.port}`);
    });
  } catch (err) {
    console.error("No se pudo iniciar el servidor:", err.message);
    process.exit(1);
  }
}

start();
