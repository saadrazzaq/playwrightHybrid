// @ts-check
const { expect } = require("@playwright/test");
const { Helper } = require("../Helper");
const { JsonReader } = require("../../utils/reader/jsonReader");
const { runStep } = require("../report/decorators/ReportActions");
const { logError, logInfo } = require("../logger/Logger");
const { WaitFor } = require("../../../config/waitFor");

class WebHelper extends Helper {
    /**
     * @param {import('@playwright/test').Page} webPage 
     * @param {import('@playwright/test').BrowserContext} browserContext 
     * @param {string} jsonPath 
     */
    constructor(webPage, browserContext, jsonPath) {
        super();
        this.webPage = webPage;
        this.browserContext = browserContext;
        this.json = new JsonReader(jsonPath);
    }

    /**
     * @param {Object} params
     * @param {string} params.locatorName
     * @param {string} [params.valueToUse]
     */
    async changeValueOnUi(params) {
        return await runStep(`changeValueOnUi ${params.locatorName}`, async () => {
            const { locatorName, valueToUse } = params;
            const { locatorType, locatorValue, objName, objType } = await this.createLocatorValue(params);

            let retVal = false;
            const locator = await this.findElement(objName, locatorType, true);

            if (!locator) {
                expect(false, `Locator not found: ${locatorName}`).toBeTruthy();
                return false;
            }

            try {
                switch (objType?.toLowerCase()) {
                    case "toggle":
                        retVal = await this.changeToggleStatus(locator, locatorName, valueToUse);
                        break;
                    case "checkbox":
                        const currentStatus = await this.isChecked(locator);
                        if (valueToUse === "true" && !currentStatus) {
                            await this.check(locator);
                        } else if (valueToUse === "false" && currentStatus) {
                            await this.uncheck(locator);
                        }
                        expect(String(await this.isChecked(locator))).toBe(valueToUse);
                        retVal = true;
                        break;
                    case "textbox":
                    case "textarea":
                        retVal = await this.enterText(locator, valueToUse);
                        break;
                    case "dropdown":
                        await this.selectItemInDropdown(locatorValue, valueToUse);
                        retVal = true;
                        break;
                    default:
                        expect(false, `Unsupported Object type: ${objType}`).toBeTruthy();
                }
            } catch (error) {
                logError(`Error in changeValueOnUi: ${error}`);
                return null;
            }
            return retVal;
        });
    }

    async createLocatorValue(params) {
        const { locatorName } = params;
        const isRawXPath = locatorName.includes("//") || locatorName.startsWith("xpath=") || locatorName.startsWith("//");
        const isRawCSS = locatorName.includes(".") || locatorName.startsWith("#") || locatorName.startsWith("css=");

        if (isRawXPath || isRawCSS) {
            return {
                objName: locatorName,
                objType: "raw",
                locatorType: isRawXPath ? "xpath" : "css",
                locatorValue: locatorName,
            };
        }

        const locatorType = this.json.getJsonValue(locatorName, "locatorType");
        const locatorValue = this.json.getJsonValue(locatorName, "locatorValue");
        const objType = this.json.getJsonValue(locatorName, "objType");

        return { objName: locatorName, locatorType, locatorValue, objType };
    }

    async findElement(locatorValue, locatorType = "xpath", mandatory = true, all = false, visibleOnly = true) {
        return await runStep(`findElement ${locatorType}=${locatorValue}`, async () => {
            const type = locatorType.trim().toLowerCase();
            const value = locatorValue.trim();

            let locator;
            const locatorBuilders = {
                css: () => this.webPage.locator(value),
                xpath: () => this.webPage.locator(`xpath=${value}`),
                text: () => this.webPage.getByText(value, { exact: true }),
                testid: () => this.webPage.locator(`[data-testid=${value}]`),
                role: () => this.webPage.locator(`role=${value}`),
                label: () => this.webPage.getByLabel(value),
                placeholder: () => this.webPage.getByPlaceholder(value),
            };

            const builder = locatorBuilders[type];
            if (!builder) return null;

            locator = builder().filter({ visible: visibleOnly });

            const WAIT_TIMEOUT_MS = 8000;
            const state = visibleOnly ? "visible" : "attached";

            for (let attempt = 1; attempt <= WaitFor.FIND_ELEMENT_RETRY; attempt++) {
                try {
                    await locator.first().waitFor({ state, timeout: WAIT_TIMEOUT_MS });
                    const count = await locator.count();
                    if (count > 0) return all ? locator : locator.first();
                } catch (e) {}
                if (attempt < WaitFor.FIND_ELEMENT_RETRY) await this.delay(1);
            }

            if (mandatory) expect.soft(false, `Failed to find element: ${value}`).toBeTruthy();
            return null;
        });
    }

    async navigateToUrl(url) {
        await runStep(`navigateToUrl ${url}`, async () => {
            await this.webPage.goto(url, { waitUntil: "domcontentloaded" });
            await this.webPage.waitForLoadState("load");
        });
    }

    async click(selectorOrLocator) {
        await runStep(`click`, async () => {
            const locator = typeof selectorOrLocator === "string" 
                ? await this.findElement(selectorOrLocator) 
                : selectorOrLocator;
            await locator?.click();
        });
    }

    async enterText(locator, text) {
        await runStep(`enterText`, async () => {
            await locator.fill(text);
            return true;
        });
    }

    async isChecked(locator) {
        return await locator.isChecked();
    }

    async check(locator) {
        await locator.check();
    }

    async uncheck(locator) {
        await locator.uncheck();
    }
}

module.exports = { WebHelper };
