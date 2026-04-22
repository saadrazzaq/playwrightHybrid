// @ts-check
const winston = require("winston");
const { inspect } = require("util");
const fs = require("fs");

const LOGS_DIRECTORY = "logs";
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const MAX_FILES = 15;

const cleanMeta = (info) => {
  const { timestamp, level, message, stack, service, meta, splat, ...rest } = info;
  const cleaned = {};
  for (const [key, value] of Object.entries(rest)) {
    if (!key.startsWith("Symbol(") && value !== "undefined" && value !== null) {
      cleaned[key] = value;
    }
  }
  return cleaned;
};

const consoleFormat = winston.format.combine(
  winston.format.timestamp({ format: "DD-MM-YYYY HH:mm:ss" }),
  winston.format.errors({ stack: true }),
  winston.format.colorize({ all: true }),
  winston.format.printf((info) => {
    const { timestamp, level, message, stack, ...meta } = info;
    let log = `${timestamp} [${level}]: ${message}`;
    if (Object.keys(meta).length > 0) {
      log += `\n${inspect(meta, { depth: null, colors: true })}`;
    }
    return stack ? `${log}\n${stack}` : log;
  })
);

const fileFormat = winston.format.combine(
  winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
  winston.format.errors({ stack: true }),
  winston.format.printf((info) => {
    const { timestamp, level, message, stack } = info;
    const meta = cleanMeta(info);
    let log = `${timestamp} [${level.toUpperCase()}]: ${message}`;
    if (Object.keys(meta).length > 0) {
      log += `\n${inspect(meta, { depth: null, colors: false })}`;
    }
    return stack ? `${log}\n${stack}` : log;
  })
);

if (!fs.existsSync(LOGS_DIRECTORY)) {
  fs.mkdirSync(LOGS_DIRECTORY);
}

const loggerConfig = {
  level: "silly",
  defaultMeta: { service: "playwright-hybrid-framework" },
  transports: [
    new winston.transports.File({
      filename: `${LOGS_DIRECTORY}/error.log`,
      level: "error",
      maxsize: MAX_FILE_SIZE,
      maxFiles: MAX_FILES,
    }),
    new winston.transports.File({
      filename: `${LOGS_DIRECTORY}/combined.log`,
      maxsize: MAX_FILE_SIZE,
      maxFiles: MAX_FILES,
    }),
    new winston.transports.Console({ format: consoleFormat }),
  ],
  exceptionHandlers: [
    new winston.transports.File({
      filename: `${LOGS_DIRECTORY}/exceptions.log`,
      maxsize: MAX_FILE_SIZE,
      maxFiles: MAX_FILES,
    }),
  ],
  rejectionHandlers: [
    new winston.transports.File({
      filename: `${LOGS_DIRECTORY}/rejections.log`,
      maxsize: MAX_FILE_SIZE,
      maxFiles: MAX_FILES,
    }),
  ],
  exitOnError: false,
};

const logger = winston.createLogger(loggerConfig);

const log = (level, message, meta) => {
  logger.log(level, message, {
    ...(meta && typeof meta === "object" ? meta : { meta }),
  });
};

const logInfo = (message, meta) => log("info", message, meta);
const logError = (message, error) => log("error", message, error);
const logWarn = (message, meta) => log("warn", message, meta);
const logDebug = (message, meta) => log("debug", message, meta);
const logHttp = (message, meta) => log("http", message, meta);

const logFunctionCall = (funcName, args) => {
  logInfo(`Function: ${funcName} called`, {
    parameters: args,
    timestamp: new Date().toISOString(),
  });
};

module.exports = { logInfo, logError, logWarn, logDebug, logHttp, logFunctionCall, default: logger };
