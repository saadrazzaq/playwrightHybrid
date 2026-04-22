// @ts-check
const { test: base, expect } = require("@playwright/test");
const { ApiHelper, SshHelper, WebHelper } = require("../../src/helper");
const { analyzeHAR } = require("../../src/utils/harAnalyser");
const { JsonReader } = require("../../src/utils/reader/jsonReader");
const { logInfo } = require("../../src/helper/logger/Logger");

// Import Page Objects for typing
const { LoginPage } = require("../pages/web/LoginPage");
const { BookingService } = require("../pages/api/BookingService");

const test = base.extend({
    /** @type {ApiHelper} */
    apiHelper: async ({ request }, use) => {
        await use(new ApiHelper(request));
    },
    /** @type {WebHelper} */
    webHelper: async ({ page, browser }, use) => {
        const context = await browser.newContext();
        await use(new WebHelper(page, context, "default.json"));
    },
    
    /** @type {LoginPage} */
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    /** @type {BookingService} */
    bookingService: async ({ apiHelper }, use) => {
        await use(new BookingService(apiHelper));
    },

    /** @type {SshHelper} */
    ssh: async ({}, use) => {
        await use(new SshHelper());
    },
    /** @type {JsonReader} */
    json: async ({}, use) => {
        await use(new JsonReader("default.json"));
    },
    page: async ({ browser }, use) => {
        const context = await browser.newContext();
        const page = await context.newPage();
        await use(page);
    },
});

module.exports = { test, expect, LoginPage, BookingService };
