// @ts-check
const { defineConfig, devices } = require("@playwright/test");
require("dotenv").config();

const Config = {
  BASE_URL: process.env.BASE_URL || "",
  WORKERS: parseInt(process.env.WORKERS || "1"),
  RETRY_FAILED: parseInt(process.env.RETRY_FAILED || "0"),
  HEADLESS_BROWSER: process.env.HEADLESS_BROWSER === "true",
};

switch (process.env.NODE_ENV) {
  case "local":
    require("dotenv").config({ path: "./environments/local.env" });
    break;
  case "dev":
    require("dotenv").config({ path: "./environments/local.env" });
    break;
  case "qa":
    require("dotenv").config({ path: "./environments/qa.env" });
    break;
  case "prod":
    require("dotenv").config({ path: "./environments/prod.env" });
    break;
  default:
    break;
}

module.exports = defineConfig({
  testDir: "./tests",
  testMatch: ["**/*.spec.js", "**/*.test.js"],
  timeout: 180 * 1000,
  expect: { timeout: 180 * 1000 },
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 1 : Config.RETRY_FAILED,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : Config.WORKERS,
  /* Reporter to use. */
  reporter: [
    ["./src/utils/report/CustomReporterConfig.js"],
    ["html", { open: "never", host: "127.0.0.1", port: 5723 }],
  ],
  use: {
    trace: "retain-on-failure",
    headless: Config.HEADLESS_BROWSER,
    baseURL: Config.BASE_URL,
    screenshot: "on",
    video: "on",
    storageState: "auth.json",
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: "Microsoft Edge",
      use: {
        ...devices["Desktop Edge"],
        channel: "msedge",
        viewport: devices["Desktop Edge"].viewport,
        ignoreHTTPSErrors: true,
        acceptDownloads: true,
      },
    },
    // Uncomment to run on other browsers:
    // { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    // { name: "firefox",  use: { ...devices["Desktop Firefox"] } },
    // { name: "webkit",   use: { ...devices["Desktop Safari"] } },
    // { name: "mobile-chrome", use: { ...devices["Pixel 5"] } },
    // { name: "mobile-safari", use: { ...devices["iPhone 12"] } },
  ],
});
