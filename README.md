## Phase 6 - Add Fixture File

## Phase 6 Update

### What We Did

We added one simple fixture file:

- `fixture/baseTest.js`

We used this fixture in:

- `tests/TC1-registerUser.spec.js`
- `tests/TC2-validLogin.spec.js`
- `tests/TC3-invalidLogin.spec.js`
- `tests/TC4-logoutUser.spec.js`
- `tests/TC5-registerExistingUser.spec.js`

### Why We Did It

Before this update, we were creating page objects again and again in many test files:

- `new HomePage(page)`
- `new AuthPage(page)`

This was repeated setup.

So we moved this common setup into one simple fixture file.

### What The Fixture Gives Us

Now the fixture gives these ready-to-use objects:

- `homePage`
- `authPage`

So inside tests, we can use them directly.

### Important Note

This is a beginner-friendly fixture.

We did not add advanced fixture logic.

We only moved common page object setup into one place.

### Benefit

This gives us:

- less repeated code
- cleaner test files
- easier setup
- better readability for beginners

### Note

This fixture does not do auto login.

It only creates:

- `homePage`
- `authPage`

So the test logic still stays easy to understand.
