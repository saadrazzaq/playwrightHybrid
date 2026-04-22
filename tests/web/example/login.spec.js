// @ts-check
const { test } = require("../../fixtures/test-options");
const { LoginPage } = require("../../pages/web/LoginPage");

test.describe("Login Functionality (POM)", () => {
    
    test("Successful login with valid credentials", async ({ loginPage }) => {
        /** @type {LoginPage} */
        const page = loginPage;
        await page.navigate();
        await page.login("Admin", "admin123");
        await page.verifyLoginSuccess();
    });

    test("Failed login with invalid credentials", async ({ loginPage }) => {
        /** @type {LoginPage} */
        const page = loginPage;
        await page.navigate();
        await page.login("Invalid", "WrongPass");
        await page.verifyLoginFailure("Invalid credentials");
    });

});
