// @ts-check
const test = require("@playwright/test");

/**
 * Higher-order function for steps (JS replacement for the @step decorator).
 */
function step(stepName) {
  return function (target, context) {
    return function (...args) {
      const methodDetails = `${this.constructor.name}.${context.name}`;
      const name = stepName 
        ? `${replacePlaceholders(stepName, args)} - ${methodDetails}` 
        : methodDetails;
      return test.step(name, async () => {
        return await target.call(this, ...args);
      });
    };
  };
}

function replacePlaceholders(template, values) {
  let result = template;
  values.forEach((value) => {
    if (typeof value === 'string' || typeof value === 'number') {
      result = result.replace(/{(.*?)}/, String(value));
    }
  });
  return result;
}

module.exports = { step };
