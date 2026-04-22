// @ts-check
const winston = require('winston');
const { inspect } = require('util');
const fs = require('fs');

const LOGS_DIRECTORY = 'logs';

const consoleFormat = winston.format.combine(
  winston.format.timestamp({ format: 'DD-MM-YYYY HH:mm:ss' }),
  winston.format.colorize({ all: true }),
  winston.format.printf((info) => {
    const { timestamp, level, message, ...meta } = info;
    let log = `${timestamp} [${level}]: ${message}`;
    if (Object.keys(meta).length > 0) {
      log += `\n${inspect(meta, { depth: null, colors: true })}`;
    }
    return log;
  })
);

if (!fs.existsSync(LOGS_DIRECTORY)) {
  fs.mkdirSync(LOGS_DIRECTORY);
}

const logger = winston.createLogger({
  level: 'debug',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: `${LOGS_DIRECTORY}/error.log`, level: 'error' }),
    new winston.transports.File({ filename: `${LOGS_DIRECTORY}/combined.log` }),
    new winston.transports.Console({ format: consoleFormat })
  ]
});

const logInfo = (message, meta) => logger.info(message, meta);
const logError = (message, error) => logger.error(message, { error });

module.exports = { logInfo, logError, default: logger };
