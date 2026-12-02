const { config, validarConfig } = require("./config/config");

validarConfig();

const app = require("./app");
const { connectDB } = require("./config/db");
const { logger } = require("./config/logger");

async function start() {
  try {
    await connectDB();
    app.listen(config.port, () => {
      logger.info({ port: config.port }, "servidor iniciado");
    });
  } catch (err) {
    logger.error({ err: err.message }, "no se pudo iniciar el servidor");
    process.exit(1);
  }
}

start();
