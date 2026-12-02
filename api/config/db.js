const mongoose = require("mongoose");
const { config } = require("./config");
const { logger } = require("./logger");

async function connectDB() {
  await mongoose.connect(config.mongoUri, {
    dbName: config.mongoDbName,
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 10000,
  });
  logger.info("MongoDB conectado");
}

mongoose.connection.on("error", (err) => {
  logger.error({ err: err.message }, "error de conexion con MongoDB");
});

const disconnectDB = () => mongoose.disconnect();

module.exports = { connectDB, disconnectDB };
