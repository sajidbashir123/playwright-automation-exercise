# Playwright Automation Exercise

This repository contains a beginner-friendly Playwright test automation project built on top of [Automation Exercise](https://automationexercise.com/).

The project was improved step by step through multiple learning phases to make the test suite cleaner, more reusable, and easier to understand.

## Project Overview

This project focuses on:

- UI test automation with Playwright
- Page Object Model (POM)
- reusable page methods
- external test data
- simple utility helpers
- basic custom fixtures
- clean and readable test structure

## Tech Stack

- JavaScript
- Playwright
- Node.js

## Prerequisites

- Node.js installed
- npm installed
- a supported browser installed through Playwright

## Current Project Structure

```text
playwright_automation_exercise/
|-- fixture/
|-- pages/
|-- plan/
|-- test-data/
|-- tests/
|-- utils/
|-- playwright.config.js
|-- package.json
|-- README.md
```

## What Is Included

- page object files for reusable UI actions
- test data separated from test logic
- utility helpers for common reusable functions
- a simple custom fixture for shared setup
- Playwright test cases covering core user flows

## Test Coverage

The suite currently includes scenarios such as:

- user registration
- valid login
- invalid login
- logout
- register with an existing email
- contact us form
- verify test cases page
- verify products and product details
- search product
- verify subscription on home page
- verify subscription in cart page
- add products in cart

## Framework Improvements

This project was improved gradually through learning phases. The main improvements include:

- moving repeated code into page objects
- creating reusable page methods
- separating test data from test logic
- adding simple utility helpers
- improving setup where useful
- adding a basic fixture for shared setup

The learning notes for this work are available in `plan/playwright-learning-plan.md`.

## Installation

```bash
npm install
npx playwright install
```

## Run Tests

Run all tests:

```bash
npx playwright test
```

## Best Practices Used

- tests kept short and readable
- reusable logic moved to page objects
- test data separated from tests
- repeated setup reduced with fixtures
- beginner-friendly structure without unnecessary complexity

## Notes

- This project is designed as a learning-focused automation framework.
- The structure is intentionally simple and easy to follow.
- Advanced enterprise patterns were avoided unless they added clear value.

## Author

Muhammad Sajid Bashir
