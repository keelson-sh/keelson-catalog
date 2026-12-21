---
name: typescript-react-setup
description:
  Sets up a web frontend's lint, format, strict type check, tests and CI, then
  records the commands and the project's testing conventions. Use when the user
  asks to run typescript-react-setup, or when kickoff reaches the conventions
  step for the typescript-react bundle.
disable-model-invocation: true
metadata:
  opencode/autoinvoke: false
---

# Web frontend setup

Give the project ESLint, Prettier, TypeScript in strict mode, a test runner and
a CI workflow, and write down what they are. The files you write belong to the
project; change them as the project needs.

Run `keelson` when it is installed, otherwise `npx --yes @keelson-sh/keelson`
(`--yes` so npx does not stop to ask). A bare `npx keelson` fetches an unrelated
package.

## Before you start

Read the manifests (`stack.manifests`) and the config files at the root. Use the
project's package manager (`stack.packageManager`) for every install and script.
Note what already exists: a linter, formatter or test config, scripts, a CI
file.

Then show the plan in one list: each file you will add or change, and for each
change to an existing file, the diff. Never replace or rewrite existing config
without a yes. Keep what works, and add only what is missing.

## 1. Lint, format and types

- **ESLint** with its recommended rules and the TypeScript ones, and the
  framework's own plugin when the framework has one. Keep a generator's config
  and extend it.
- **Prettier** with its defaults, and the ESLint config that turns off rules
  Prettier owns. Add an ignore file for build output.
- **TypeScript strict:** `"strict": true` in `tsconfig.json`. If turning it on
  breaks the build, show the errors and ask before you fix them or leave it off.
- **Scripts:** `lint` runs ESLint and then the type check (`tsc --noEmit`, or
  the framework's own type check), so one command checks both. Tell the user the
  type check is part of `lint`. `format` runs Prettier in write mode, and
  `format:check` in check mode, for CI.

## 2. Tests

If the project has a test runner, keep it. If it has none, propose the runner
the framework's docs recommend, add it after a yes, with one passing example
test, and a `test` script that runs once and exits.

## 3. CI

Pick the CI system in this order:

1. **The CI files.** GitHub Actions when `.github/workflows/` exists, GitLab CI
   when `.gitlab-ci.yml` exists, both when both exist.
2. **The git remote's host,** when there is no CI file: GitHub Actions for a
   GitHub remote, GitLab CI for a GitLab one.
3. **Otherwise ask** the user which one to use.

Add one job, to the existing workflow when there is one: check out, set up the
Node version the project pins, install (`commands.install`), then lint
(`commands.lint`), the format check, the tests (`commands.test`) and the build
(`commands.build`) when the project has one. End with keelson's two steps:

```
node .agents/keelson/runner.mjs verify
node .agents/keelson/runner.mjs checks
```

Run every command once locally before you finish, and fix what fails.

## 4. Record it

**Commands.** Show the commands you made true, then set each with
`keelson facts set`: the lint command (`commands.lint`), the format command
(`commands.format`) and the test command (`commands.test`). Set only those that
run. There is no fact for the type check: it runs inside `commands.lint`.

**Testing conventions.** If the project already registers its testing
conventions (`docs.testing-conventions`), or has `docs/testing.md`, keep that
file and register its path. Otherwise write `docs/testing.md`, in the language
recorded as `language.prose`, with what the project now does:

- where tests live and how test files are named;
- the framework and runner, and how to run one test;
- how test data, fixtures and factories are made;
- what is mocked, and what runs for real.

Register it with `keelson facts set docs.testing-conventions docs/testing.md`.

Finish with the list of files written and changed, and ask the user to review
and commit them.
