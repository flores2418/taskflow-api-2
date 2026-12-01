const mongoose = require("mongoose");
const { config } = require("./config");

async function connectDB() {
  await mongoose.connect(config.mongoUri, {
    dbName: config.mongoDbName,
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 10000,
  });
  console.log("MongoDB conectado");
}

mongoose.connection.on("error", (err) => {
  console.error("Error de conexion:", err.message);
});

const disconnectDB = () => mongoose.disconnect();

module.exports = { connectDB, disconnectDB };
