# 🎭 Playwright Hybrid Framework (JS Edition)

[![Playwright](https://img.shields.io/badge/Playwright-1.56+-green.svg)](https://playwright.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow.svg)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

A unified automation framework built on top of **Microsoft Playwright** (JavaScript), designed for Web, API, Mobile, and Load testing.

**Maintained by:** [Muhammad Saad Razzaq](https://github.com/saadrazzaq)
**Repository:** [saadrazzaq/playwrightHybrid](https://github.com/saadrazzaq/playwrightHybrid)

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js**: [Download and install](https://nodejs.org/) (Version 20+ recommended).
- **Git**: [Download and install](https://git-scm.com/).

### 2. Installation
Clone the repository and install dependencies:
```bash
git clone https://github.com/saadrazzaq/playwrightHybrid.git
cd playwrightHybrid
npm install
npx playwright install --with-deps
```

### 3. Running Tests
```bash
# Run all tests (UI mode)
npm run test

# Run API tests
npm run test:api

# Run sanity suite
npm run sanity
```

---

## 🛠️ How to Add Your Tests

This framework makes it easy to add new tests for different layers. Follow these step-by-step guides for each type.

### 🏗️ 1. Page Object Model (POM) - Recommended
To keep your tests clean and maintainable, all locators, actions, and assertions should stay in **Page Classes** located in `tests/pages`.

**Example Page Class (`tests/pages/web/LoginPage.js`):**
```javascript
class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.getByPlaceholder("Username");
  }
  async login(user, pass) {
    await this.usernameInput.fill(user);
    // ...
  }
}
```

**Clean Spec (`tests/web/login.spec.js`):**
```javascript
test("Login Test", async ({ loginPage }) => {
  await loginPage.navigate();
  await loginPage.login("Admin", "admin123");
  await loginPage.verifyLoginSuccess();
});
```

### 🌐 2. Web UI Testing
... (existing content) ...

### 🔌 2. API Testing
API tests are located in `tests/api`.

**Steps to add a new API test:**
1. Create a new file: `tests/api/my-api-test.spec.js`.
2. Use the `api` helper provided in the fixtures:
   ```javascript
   const { test, expect } = require("../fixtures/test-options");

   test("GET /user - Should return success", async ({ api }) => {
     const response = await api.invokeGetApi("/api/users/1");
     expect(response.status()).toBe(200);
     
     const body = await response.json();
     expect(body.data.id).toBe(1);
   });

   test("POST /user - Create new user", async ({ api }) => {
     const payload = { name: "Saad", job: "QA Engineer" };
     const response = await api.invokePostApi("/api/users", payload);
     expect(response.status()).toBe(201);
   });
   ```

### 📱 3. Mobile Emulation / Native Testing
Mobile tests use Playwright's device emulation or Appium.

**Steps to add a Mobile Emulation test:**
1. In `playwright.config.js`, ensure the project is defined:
   ```javascript
   {
     name: 'Mobile Chrome',
     use: { ...devices['Pixel 5'] },
   }
   ```
2. Run your web tests with the mobile project:
   ```bash
   npx playwright test --project="Mobile Chrome"
   ```

### 🚀 4. Load Testing (Artillery Integration)
Load tests use [Artillery](https://www.artillery.io/) combined with Playwright scripts.

**Steps to add a Load test:**
1. Create a script in `tests/load/my-load-config.yml`.
2. Define your scenarios using the Playwright engine:
   ```yaml
   config:
     target: "https://your-app.com"
     engines:
       playwright: {}
   scenarios:
     - engine: playwright
       testFunction: "myLoadScenario"
       path: "./load-scenarios.js"
   ```
3. Run with:
   ```bash
   artillery run tests/load/my-load-config.yml
   ```

---

## 📁 Project Structure

```text
├── config/                # Global configuration & wait times
├── src/
│   ├── helper/            # Web, API, and SSH logic helpers
│   ├── utils/             # Loggers, Readers, and Reporters
├── tests/
│   ├── api/               # API specific test specs
│   ├── web/               # UI specific test specs
│   ├── fixtures/          # Playwright custom fixtures
│   ├── resources/         # Test data & UI Maps
├── playwright.config.js   # Master configuration
└── package.json           # Scripts & dependencies
```

---

## 🏆 Credits & Contribution
Developed and maintained by **Muhammad Saad Razzaq**.

If you use this framework, please give it a ⭐ on [GitHub](https://github.com/saadrazzaq/playwrightHybrid).

Feel free to open issues or PRs to improve the framework!