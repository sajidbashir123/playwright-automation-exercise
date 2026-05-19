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

- [x] Update files inside `pages/`
- [x] Update related test files in `tests/`

### Steps

- [x] Identify repeated actions
- [x] Convert repeated actions into reusable methods
- [x] Improve method naming
- [x] Keep methods small and clear
- [x] Avoid unnecessary abstraction

---

## Phase 3 - Add Test Data Folder

### Goal

Remove hardcoded test data.

### Why

To keep test data separate from test logic.

### Files/Folders

- [x] Create `test-data/`
- [x] Create simple data files
- [x] Update test files to use external data
- [x] Do this only where required

### Steps

- [x] Move reusable test data out of test files
- [x] Store data in JSON or simple JS objects
- [x] Replace hardcoded values in tests
- [x] Keep data files simple and easy to read

### Expected Structure

- [x] `tests/`
- [x] `pages/`
- [x] `test-data/`

---

## Phase 4 - Add Utils Folder

### Goal

Create reusable helper functions.

### Why

To keep small common helper logic in one place.

### Files/Folders

- [x] Create `utils/`
- [x] Create only needed helper files
- [x] Update tests or pages where needed
- [x] keep utils folder beginner-friendly for better understanding

### Steps

- [x] Add only genuinely reusable helpers
- [x] Create simple helpers like random email generator
- [x] Keep helper functions small and clear
- [x] Do not create unnecessary utility files

### Expected Structure

- [x] `tests/`
- [x] `pages/`
- [x] `test-data/`
- [x] `utils/`

---

## Phase 5 - Improve Hooks Usage

### Goal

Use Playwright hooks properly.

### Why

To keep setup cleaner without making tests confusing.

### Files/Folders

- [x] Update test files where setup is repeated

### Steps

- [x] Identify repeated setup steps
- [x] Use `beforeEach` only where useful
- [x] Keep setup readable
- [x] Avoid overusing hooks
- [x] Understand when hooks help and when they are not needed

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
