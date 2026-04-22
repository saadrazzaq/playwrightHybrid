// @ts-check
/**
 * @step decorator replacement for plain JavaScript.
 * Since JS doesn't support decorators natively, this is used as a higher-order
 * wrapper function instead of a class method decorator.
 *
 * Usage inside a class method:
 *   async myMethod(...args) {
 *     return step("myStep", async () => { ... });
 *   }
 */
const { StepRunner } = require("../stepRunner");
const { logError } = require("../../logger/Logger");

/**
 * Wraps a function call inside a named Playwright test.step
 * @param {string} stepTitle
 * @param {Function} fn
 */
async function runStep(stepTitle, fn) {
  return await StepRunner.run(stepTitle, fn);
}

function replacePlaceholders(template, values) {
  let result = template;
  let valueIndex = 0;
  result = result?.replace(/{[^}]*}/g, () => {
    if (valueIndex < values.length) {
      const value = values[valueIndex];
      valueIndex++;
      if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
        return String(value);
      } else if (value === null || value === undefined) {
        return String(value);
      } else if (typeof value === "object") {
        return JSON.stringify(value);
      }
    }
    return "";
  });
  return result;
}

function formatArg(arg) {
  if (arg === null || arg === undefined) return String(arg);
  if (typeof arg === "string" || typeof arg === "number" || typeof arg === "boolean") return String(arg);
  if (typeof arg === "object") {
    try {
      return JSON.stringify(arg);
    } catch {
      return `[Object]`;
    }
  }
  return JSON.stringify(arg);
}

module.exports = { runStep, replacePlaceholders, formatArg };
