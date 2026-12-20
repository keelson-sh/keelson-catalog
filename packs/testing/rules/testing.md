---
description:
  What deserves a test, at which level, with what data and fakes, and how to
  judge coverage. Read before you add, change or review tests.
applies-to:
  [
    "**/test/**",
    "**/tests/**",
    "**/__tests__/**",
    "**/*.test.*",
    "**/*.spec.*",
    "**/*_test.*",
    "**/test_*",
    "**/*Test.*",
    "**/*Tests.*",
  ]
---

# Testing

A test suite earns its cost when it fails for real breaks, passes otherwise, and
runs fast enough that people run it. Spend tests where a break would hurt.

When the project has its own testing conventions (`docs.testing-conventions`),
read them first: where tests live, the framework and runner, naming, fixtures
and what is mocked. Where they and this rule differ, the project's conventions
win.

## What deserves a test

- Behavior that callers depend on: public functions, endpoints, commands,
  messages between services, and the flows a user goes through.
- Logic with branches: validation, permissions, calculations, state changes,
  parsing and error handling.
- Boundaries: empty, zero, one and many; the limit and one past it; missing,
  malformed, duplicate and unauthorized input; dates across midnight, month ends
  and time zones.
- What does not deserve one: code with no logic of its own, the behavior of the
  framework or a library, generated code, and wording a person will change.

## Pick the level

- **Unit tests** for logic with many cases. They run in memory, without the
  network, the disk or a database.
- **Integration tests** where your code meets something real: the database, the
  file system, a queue, another module's public interface. Queries, mappings and
  wiring break here, and only here.
- **End-to-end tests** for the few paths that must never break, through the
  running app. They are slow and break for unrelated reasons, so keep them few.

Test each case at the lowest level that can see its break. Follow the project's
existing split and folder layout, and ask the user before you add a new kind of
test or a new test tool.

## Test data and fixtures

- Each test builds the data it needs, in the test, with a factory or builder
  that fills in defaults. The test states only the fields that matter to it.
- Each test sets up and cleans up its own state. A test passes alone, in any
  order, and in parallel when the runner runs tests that way.
- Keep shared fixtures small and read-only. A large fixture file that many tests
  use hides which field matters, and one edit breaks many tests at once.
- Use realistic data: the full shape of real records, long strings, non-ASCII
  text, large numbers. Never put real personal data or real secrets in a
  fixture.
- Control the clock, random seeds and generated ids, or pass them in, so a test
  gives the same result on every run.

## Fakes and mocks

- Fake only at the edges of the system: the network, third-party services, the
  clock, randomness, email and payments. Keep your own modules real.
- Prefer a real local dependency, such as a test database, a temporary folder or
  an in-process server, to a fake when it is fast enough.
- A fake keeps the contract of the real thing. When you own both, run the same
  contract tests against each, so the fake cannot drift.

## Flaky tests

- A test that sometimes fails is a bug, in the test or in the code. Find the
  cause: shared state, test order, the clock, fixed sleeps, concurrency, the
  network, or results in an order nobody guaranteed.
- Reproduce it by running the one test many times with the test command
  (`commands.test`), alone and with the suite.
- Never fix it with a retry or a longer sleep. Wait for the condition the test
  needs, not for a length of time.
- If you cannot fix it now, tell the user. Do not delete, skip or weaken a
  failing test without their yes.

## Judging coverage

- Coverage shows which code never ran, not what was checked. Read the uncovered
  lines in the code you changed: each one is a missing test or code that can go.
- Judge a change by its cases. List each branch, error path and boundary it
  adds, and point to the test that fails when that case breaks.
- Do not chase a percentage, and do not add tests that run code without checking
  a result. When the project sets a coverage threshold, meet it, and never lower
  it to make a change pass.
