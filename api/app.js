const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const pinoHttp = require("pino-http");

const teamRoutes = require("./routes/teamRoutes");
const userRoutes = require("./routes/userRoutes");
const taskRoutes = require("./routes/taskRoutes");
const { notFound, errorHandler } = require("./middlewares/errorHandler");
const { logger } = require("./config/logger");
const { config } = require("./config/config");

const app = express();

app.use(pinoHttp({ logger }));
app.use(cors({ origin: config.corsOrigins }));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "TaskFlow API funcionando" });
});

app.get("/health", async (req, res) => {
  try {
    await mongoose.connection.db.admin().ping();
    const tiempoActivo = process.uptime();
    res.json({ status: "ok", uptime: tiempoActivo });
  } catch {
    res.status(503).json({ status: "error", db: "down" });
  }
});

app.use("/api/teams", teamRoutes);
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
