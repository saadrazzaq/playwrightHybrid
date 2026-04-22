// @ts-check
const { expect } = require("@playwright/test");

class LoginPage {
    /**
     * @param {import('@playwright/test').Page} page 
     */
    constructor(page) {
        this.page = page;
        // Locators (Private-like naming convention)
        this._usernameInput = page.getByPlaceholder("Username");
        this._passwordInput = page.getByPlaceholder("Password");
        this._loginButton = page.getByRole("button", { name: "Login" });
        this._errorMessage = page.locator(".oxd-alert-content-text");
    }

    /**
     * Navigates to the login page
     */
    async navigate() {
        await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    }

    /**
     * Performs login action
     * @param {string} username 
     * @param {string} password 
     */
    async login(username, password) {
        await this._usernameInput.fill(username);
        await this._passwordInput.fill(password);
        await this._loginButton.click();
    }

    /**
     * Verifies if on dashboard
     */
    async verifyLoginSuccess() {
        await expect(this.page).toHaveURL(/dashboard/);
    }

    /**
     * Verifies error message
     * @param {string} expectedMessage 
     */
    async verifyLoginFailure(expectedMessage) {
        await expect(this._errorMessage).toHaveText(expectedMessage);
    }
}

module.exports = { LoginPage };
