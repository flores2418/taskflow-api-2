require("dotenv").config({ quiet: true });

const VARIABLES_OBLIGATORIAS = ["MONGO_URI", "CORS_ORIGIN"];

const validarConfig = () => {
  const faltantes = VARIABLES_OBLIGATORIAS.filter((nombre) => !process.env[nombre]);

  if (faltantes.length > 0) {
    console.error(`Faltan variables de entorno: ${faltantes.join(", ")}`);
    process.exit(1);
  }
};

const origenes = (process.env.CORS_ORIGIN ?? "").split(",").filter(Boolean);

const config = {
  port: Number(process.env.PORT ?? 3000),
  mongoUri: process.env.MONGO_URI,
  mongoDbName: process.env.MONGO_DB_NAME,
  corsOrigins: origenes,
  logLevel: process.env.LOG_LEVEL ?? "info",
};

module.exports = { config, validarConfig };
