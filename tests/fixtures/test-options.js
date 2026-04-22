// @ts-check
const { mergeTests, expect: baseExpect } = require("@playwright/test");
const { test: customFixture } = require("./customFixtures");

/**
 * @typedef {Object} CustomFixtures
 * @property {import('./customFixtures').LoginPage} loginPage
 * @property {import('./customFixtures').BookingService} bookingService
 * @property {import('../../src/helper/api/apiHelper').ApiHelper} apiHelper
 * @property {import('../../src/helper/web/webHelper').WebHelper} webHelper
 */

/** @type {import('@playwright/test').TestType<import('@playwright/test').PlaywrightTestArgs & import('@playwright/test').PlaywrightTestOptions & CustomFixtures, import('@playwright/test').PlaywrightWorkerArgs & import('@playwright/test').PlaywrightWorkerOptions>} */
const test = mergeTests(customFixture);
const expect = baseExpect;

module.exports = { test, expect };
