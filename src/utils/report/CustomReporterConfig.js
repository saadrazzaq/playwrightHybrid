// @ts-check
const { logInfo, logError } = require('./Logger');

class CustomReporterConfig {
  constructor(options = {}) {
    logInfo(`Reporter Initialized: ${options.customOption || 'Default'}`);
  }

  onBegin(config, suite) {
    logInfo(`Test Suite Started: ${suite.title} (${suite.allTests().length} tests)`);
  }

  onTestBegin(test) {
    logInfo(`Test Case Started: ${test.title}`);
  }

  onTestEnd(test, result) {
    logInfo(`Test Case Completed: ${test.title} - Status: ${result.status}`);
  }

  onStepBegin(test, result, step) {
    if (step.category === 'test.step') {
      logInfo(`Executing Step: ${step.title}`);
    }
  }

  onError(error) {
    logError(`Reporter Error: ${error.message}`);
  }

  onEnd(result) {
    console.log(`Test Suite Completed: ${result.status}`);
  }
}

module.exports = CustomReporterConfig;
