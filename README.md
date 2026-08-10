# 🚀 OrangeHRM Playwright Automation

End-to-end automation framework built with **Playwright + TypeScript** for testing the OrangeHRM application.

This project follows QA Automation / SDET best practices, using **Page Object Model**, **Fixtures**, and **test data separation** to keep the framework clean, scalable, and easy to maintain.

---

## 🛠️ Tech Stack

* 🎭 Playwright
* 📘 TypeScript
* 🟢 Node.js
* 📦 npm
* 🔄 Git & GitHub

---

## 📁 Project Structure

```text
orangehrm-playwright

├── tests/
│   └── e2e/
│       └── login.spec.ts
│
├── pages/
│   └── LoginPage.ts
│
├── fixtures/
│   └── test.ts
│
├── data/
│   ├── users.ts
│   └── messages.ts
│
├── utils/
│
├── playwright.config.ts
└── package.json
```

---

## 🏗️ Architecture

### 📄 Tests

Contains the test scenarios and business flows.

Example:

```text
tests/e2e/login.spec.ts
```

Tests are responsible for validating application behavior without handling implementation details.

---

### 🖥️ Page Objects

Page Objects centralize page interactions and selectors.

Example:

```text
pages/LoginPage.ts
```

Responsibilities:

* Locators
* Page actions
* Reusable methods

Example:

```typescript
await loginPage.login(username, password);
```

---

### 🧩 Fixtures

Fixtures manage and provide reusable dependencies across tests.

Instead of creating Page Objects manually:

```typescript
const loginPage = new LoginPage(page);
```

Tests can receive them directly:

```typescript
test('login successfully', async ({ loginPage }) => {

    await loginPage.open();

});
```

---

### 📚 Test Data

Stores reusable test information.

Example:

```text
data/users.ts
```

Keeps credentials and test data separated from test scenarios.

---

### 💬 Messages

Stores expected application messages.

Example:

```text
data/messages.ts
```

Avoids hardcoded validations inside tests and makes maintenance easier.

---

# ▶️ Running the Project

## Install dependencies

```bash
npm install
```

## Install Playwright browsers

```bash
npx playwright install
```

## Run tests

Default mode:

```bash
npx playwright test
```

UI Mode:

```bash
npx playwright test --ui
```

Debug mode:

```bash
npx playwright test --debug
```

Run with browser visible:

```bash
npx playwright test --headed
```

---

# ✅ Automated Scenarios

## Authentication

* ✅ Successful login
* 🚧 Invalid login
* 🚧 Logout flow

---

# 📌 Roadmap

* [ ] Add more Page Objects
* [ ] Add API testing
* [ ] Add dynamic test data with Faker
* [ ] Add Allure reporting
* [ ] Configure CI/CD pipeline
* [ ] Add Docker execution
* [ ] Enable parallel execution
* [ ] Add environment management

---

# 🎯 Goal

Build a scalable automation framework applying real-world QA Automation/SDET concepts, focusing on:

* Clean architecture
* Reusability
* Maintainability
* Easy test expansion

---

👨‍💻 Built as a continuous learning project focused on Playwright automation and software quality engineering.
