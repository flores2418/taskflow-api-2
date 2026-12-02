const pino = require("pino");
const { config } = require("./config");

const nivel = process.env.NODE_ENV === "test" ? "silent" : config.logLevel;

const logger = pino({
  level: nivel,
  redact: ["req.headers.authorization", "req.headers.cookie"],
});

module.exports = { logger };
