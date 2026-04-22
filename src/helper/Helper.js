// @ts-check
const { runStep } = require("./report/decorators/ReportActions");

class Helper {
  constructor() {
    this.locatorStorage = new Map();
  }

  /**
   * The `delay` function is an asynchronous function that waits for a specified amount of time before
   * resolving.
   * @param {number} time - The `time` parameter is a number that represents the duration of the delay
   * in seconds.
   * @returns {Promise<void>} a Promise that resolves to void.
   */
  async delay(time) {
    return await runStep(`delay ${time}s`, async () => {
      return new Promise((resolve) => {
        setTimeout(resolve, time * 1000);
      });
    });
  }

  /**
   * Validates whether the provided string is a valid date parsable by `Date.parse()`.
   * @param {string} date - The date string to validate.
   * @returns {Promise<boolean>} Resolves to true if the date string is valid; otherwise false.
   */
  async isValidDate(date) {
    return await runStep(`isValidDate ${date}`, async () => {
      return !isNaN(Date.parse(date));
    });
  }

  /**
   * Clears all stored locators
   */
  clearStoredLocators() {
    this.locatorStorage.clear();
  }

  /**
   * Gets a value from an array cycling through it
   * @param {string[]} testData 
   * @param {string} preVal 
   * @returns {string}
   */
  getValueFromArray(testData, preVal) {
    return runStep(`getValueFromArray`, () => {
      const currentIndex = testData.indexOf(preVal);
      const nextIndex = (currentIndex + 1) % testData.length;
      return testData[nextIndex];
    });
  }
}

module.exports = { Helper };
