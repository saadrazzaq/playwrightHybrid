// @ts-check
const { test } = require("@playwright/test");

class StepRunner {
  static async run(title, fn) {
    return await test.step(title, async () => {
      return await fn();
    });
  }
}

module.exports = { StepRunner };
