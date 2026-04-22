// @ts-check
const { logInfo, logError } = require("../../helper/logger/Logger");

class ApiError extends Error {
  constructor(message, statusCode, response) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.response = response;
  }
}

const handleError = (error) => {
  if (error instanceof ApiError) {
    logError(`API Error: ${error.message}`, {
      statusCode: error.statusCode,
      response: error.response,
    });
  } else {
    logError("Unexpected error occurred", error);
  }
  throw error;
};

const wrapAsync = async (fn, errorMessage) => {
  try {
    return await fn();
  } catch (error) {
    throw new ApiError(errorMessage, error?.response?.status, error?.response?.data);
  }
};

module.exports = { ApiError, handleError, wrapAsync };
