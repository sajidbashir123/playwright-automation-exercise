# Utils Update Explanation

## Previous Problem

The register test was using one fixed email address.

Because of that:

- the first run could pass
- the next run could fail
- the website could say the email already exists

So the test was not reliable for repeated runs.

## Solution Added

We added a small utility file:

- `utils/generateRandomEmail.js`

This utility creates a new random email every time the register test runs.

We use that random email in:

- `tests/TC1-registerUser.spec.js`
- on the `signupUser()` step

## Benefit

This gives us:

- a fresh email on every run
- fewer failures caused by duplicate email
- cleaner test code
- a simple real example of how `utils/` can help

## What Changed

- Added `utils/generateRandomEmail.js`
- Updated `tests/TC1-registerUser.spec.js`
- Replaced the hardcoded email in `signupUser()` with a generated random email

## Exact Code Change

Before:

```js
await authPage.signupUser(newUser.name, newUser.email);
```

After:

```js
const randomEmail = generateRandomEmail(newUser.name);

await authPage.signupUser(newUser.name, randomEmail);
```

The only important change is:

- the signup email is now random
- the account details part stays simple

## Simple Summary

Before:

- fixed email
- repeated run could fail

Now:

- random email
- repeated run is safer
