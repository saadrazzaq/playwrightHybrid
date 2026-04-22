// @ts-check
require("dotenv").config();

const Config = {
  BASE_URL: process.env.BASE_URL || "",
  USER_NAME: process.env.USER_NAME || "",
  PASSWORD: process.env.PASSWORD || "",
  WORKERS: parseInt(process.env.WORKERS || "1"),
  RETRY_FAILED: parseInt(process.env.RETRY_FAILED || "0"),
  MAX_TEST_RUNTIME: parseInt(process.env.MAX_TEST_RUNTIME || "1000"),
  HEADLESS_BROWSER: process.env.HEADLESS_BROWSER === "true",
};

const MCP_CONFIG = {
  mcpServers: {
    playwright: {
      url: "http://localhost:8931/sse",
    },
  },
};

module.exports = { Config, MCP_CONFIG };
