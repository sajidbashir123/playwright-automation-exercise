## Phase 5 - Improve Hooks Usage

## Phase 5 Update

### What We Did

We did one small change in:

- `tests/TC4-logoutUser.spec.js`

We changed the `beforeEach` hook name to:

- `Login before logout test`

### Why We Did It

The old hook title was not very clear for a beginner.

The new title is easier to understand because it clearly tells us:

- this is a hook
- it runs before the logout test
- its job is to log in first

### Important Note

We did not change the hook logic.

We only improved the hook name so the test is easier to read.

### Note:

Actullay the use of the hook is already there that is enough for understand, currently other there is file where we
can use the other hook

- `beforeAll`
- `afterEach`
- `afterAll`

we can use them in the test file where we need them.
