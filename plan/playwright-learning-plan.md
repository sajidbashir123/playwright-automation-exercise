# Playwright Learning Plan

This plan is simple and beginner-friendly.
We will work on only one phase at a time.

---

## Phase 1 - Move Hardcoded Code to POM

### Goal

Create a simple Page Object Model structure.

### Why

To move repeated locators and actions out of test files and make tests easier to read.

### Files/Folders

- [x] Create `pages/`
- [x] Create simple page files for repeated flows
- [x] Update related files in `tests/`

### Steps

- [x] Find repeated locators and actions in test files
- [x] Move them into simple page classes
- [x] Keep test files short and readable
- [x] Start with the most repeated pages first
- [x] Do not add fixtures, utils, or advanced patterns yet

### Expected Structure

- [x] `tests/`
- [x] `pages/`
- [x] `playwright.config.js`

---

## Phase 2 - Clean and Reusable Methods

### Goal

Improve readability and reusability.

### Why

To reduce repeated code and make methods easier to understand.

### Files/Folders

- [ ] Update files inside `pages/`
- [ ] Update related test files in `tests/`

### Steps

- [ ] Identify repeated actions
- [ ] Convert repeated actions into reusable methods
- [ ] Improve method naming
- [ ] Keep methods small and clear
- [ ] Avoid unnecessary abstraction

---

## Phase 3 - Add Test Data Folder

### Goal

Remove hardcoded test data.

### Why

To keep test data separate from test logic.

### Files/Folders

- [ ] Create `test-data/`
- [ ] Create simple data files
- [ ] Update test files to use external data
- [ ] Do this only where required

### Steps

- [ ] Move reusable test data out of test files
- [ ] Store data in JSON or simple JS objects
- [ ] Replace hardcoded values in tests
- [ ] Keep data files simple and easy to read

### Expected Structure

- [ ] `tests/`
- [ ] `pages/`
- [ ] `test-data/`

---

## Phase 4 - Add Utils Folder

### Goal

Create reusable helper functions.

### Why

To keep small common helper logic in one place.

### Files/Folders

- [ ] Create `utils/`
- [ ] Create only needed helper files
- [ ] Update tests or pages where needed
- [ ] keep utils folder beginner-friendly for better understanding

### Steps

- [ ] Add only genuinely reusable helpers
- [ ] Create simple helpers like random email generator
- [ ] Keep helper functions small and clear
- [ ] Do not create unnecessary utility files

### Expected Structure

- [ ] `tests/`
- [ ] `pages/`
- [ ] `test-data/`
- [ ] `utils/`

---

## Phase 5 - Improve Hooks Usage

### Goal

Use Playwright hooks properly.

### Why

To keep setup cleaner without making tests confusing.

### Files/Folders

- [ ] Update test files where setup is repeated

### Steps

- [ ] Identify repeated setup steps
- [ ] Use `beforeEach` only where useful
- [ ] Keep setup readable
- [ ] Avoid overusing hooks
- [ ] Understand when hooks help and when they are not needed

---

## Phase 6 - Basic Professional Cleanup

### Goal

Make the framework cleaner without making it complex.

### Why

To improve readability and structure gradually like a real project.

### Files/Folders

- [ ] Review `tests/`
- [ ] Review `pages/`
- [ ] Review `test-data/`
- [ ] Review `utils/`

### Steps

- [ ] Remove duplicate code
- [ ] Improve folder organization only if needed
- [ ] Improve naming and readability
- [ ] Keep everything beginner-friendly
- [ ] Do not add enterprise-level architecture

---

## Phase 7 - Add Fixture File

### Goal

Create a simple fixture file for common setup.

### Why

To avoid repeating the same setup in many test files and keep tests cleaner.

### Files/Folders

- [ ] Create `fixture/`
- [ ] Create a simple fixture file
- [ ] Update test files only where needed
- [ ] Keep fixture code beginner-friendly for better understanding

### Steps

- [ ] Understand what fixture means in simple words
- [ ] Create one basic custom fixture file
- [ ] Move only common setup into fixture
- [ ] Keep test files simple and readable
- [ ] Avoid advanced fixture patterns in the beginning
- [ ] Use fixtures only where they make the code easier to understand

### Expected Structure

- [ ] `tests/`
- [ ] `pages/`
- [ ] `test-data/`
- [ ] `utils/`
- [ ] `fixture/`

---

## Working Rule

- [ ] Complete one phase first
- [ ] Check all completed items in that phase
- [ ] Get confirmation before moving to next phase
