# Playwright + TypeScript Automation Framework
This repository contains a web UI and API test automation framework built from scratch using **Playwright** and **TypeScript**. It is designed using clean coding practices, the Page Object Model (POM), and is configured to run automatically via continuous integration.
## ✨ Core Highlights
* **Page Object Model (POM):** Separates the test scripts from the UI element locators for easy maintenance.
* **API Integration:** Uses Playwright's native request capabilities to handle backend authentication and fast test data setup.
* **Parallel Execution:** Configured to run tests concurrently across Chromium, Firefox, and WebKit to save execution time.
* **CI/CD Ready:** Includes a workflow configuration to run tests headlessly on GitHub infrastructure.
* **Detailed Reporting:** Generates full HTML reports with screenshots and network traces recorded automatically on test failure.
## 🛠️ Prerequisites & Setup
To run these tests locally, you need **Node.js (v18 or higher)** installed on your machine.
1. **Clone the project:**
  ```bash
  shivrajchavan-08
  cd playwright-typescript-framework
  ```
2. **Install dependencies:**
  ```bash
  npm install
  ```
3. **Install browsers:**
  ```bash
  npx playwright install
  ```
## 🏃 Running Tests
* Run all tests (Headless): `npx playwright test.`
* Run tests with UI Runner: `npx playwright test --ui.`
* View HTML Report: `npx playwright show-report.`
## 🏗️ Folder Structure Blueprint
* `pages/` - Contains Page Object classes and element locators.
* `tests/` - Contains the actual E2E and API test scripts.
* `playwright.config.ts` - Main configuration file for global parameters and environment setup.
---
* **Author:** Shivraj Chavan
* **Target:** QA Automation / SDET roles in Europe (Requires visa sponsorship)
