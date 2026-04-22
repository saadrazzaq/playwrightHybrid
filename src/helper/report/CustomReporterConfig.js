// @ts-check
const { logError, logInfo } = require("../logger/Logger");

class CustomReporterConfig {
    /**
     * @param {{ customOption?: string }} [options] 
     */
    constructor(options = {}) {
        logInfo(`playwright-framework-template ${options.customOption}`);
        this.curreentTestNumber = 0;
        this.totalTests = 0;
        this.testResults = [];
        this.testStartTime = 0;
    }

    /**
     * @param {import('@playwright/test/reporter').FullConfig} config 
     * @param {import('@playwright/test/reporter').Suite} suite 
     */
    onBegin(config, suite) {
        this.totalTests = suite.allTests().length;
        this.testStartTime = Date.now();
        logInfo(`info`, `Test Suite Execution Started : ${suite.title} , Total Test : ${this.totalTests}`);
    }

    /**
     * @param {import('@playwright/test/reporter').TestCase} test 
     */
    onTestBegin(test) {
        this.curreentTestNumber++;
        logInfo(`info`, `Test Case Started [${this.curreentTestNumber}/${this.totalTests}]: ${test.title}`);
    }

    /**
     * @param {import('@playwright/test/reporter').TestCase} test 
     * @param {import('@playwright/test/reporter').TestResult} result 
     */
    onTestEnd(test, result) {
        logInfo(`info`, `Test Case Completed : ${test.title} Status : ${result.status}`);
    }

    /**
     * @param {import('@playwright/test/reporter').TestCase} test 
     * @param {import('@playwright/test/reporter').TestResult} result 
     * @param {import('@playwright/test/reporter').TestStep} step 
     */
    onStepBegin(test, result, step) {
        if (step.category === `test.step`) {
            logInfo(`info`, `Executing Step : ${step.title}`);
        }
    }

    /**
     * @param {import('@playwright/test/reporter').TestError} error 
     */
    onError(error) {
        logError(`TestError : ${error.message}`);
    }

    /**
     * @param {import('@playwright/test/reporter').FullResult} result 
     */
    onEnd(result) {
        logInfo(`Test Suite Execution Completed : ${result.status}`);
    }
}

module.exports = CustomReporterConfig;
