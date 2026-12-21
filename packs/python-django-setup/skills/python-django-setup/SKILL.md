---
name: python-django-setup
description:
  Sets up a Python backend's lint, format, tests and CI with ruff and a test
  runner, then records the commands and the project's testing conventions. Use
  when the user asks to run python-django-setup, or when kickoff reaches the
  conventions step for the python-django bundle.
disable-model-invocation: true
metadata:
  opencode/autoinvoke: false
---

# Backend setup

Give a Python project ruff for lint and format, a test runner and a CI workflow,
and write down what they are. The files you write belong to the project; change
them as the project needs. This skill is for Python only: for another language,
say so and stop.

Run `keelson` when it is installed, otherwise `npx --yes @keelson-sh/keelson`
(`--yes` so npx does not stop to ask). A bare `npx keelson` fetches an unrelated
package.

## Before you start

Read the manifests (`stack.manifests`), usually `pyproject.toml`, and the config
files at the root. Use the project's package manager (`stack.packageManager`),
uv or pip, for every install, and build each command from it: with uv, through
uv's `run`; with pip, from the project's virtual environment. Note what already
exists: a linter, formatter or test config, a CI file.

Then show the plan in one list: each file you will add or change, and for each
change to an existing file, the diff. Never replace or rewrite existing config
without a yes. Keep what works, and add only what is missing.

## 1. Lint and format

Add ruff as a development dependency and configure it in `pyproject.toml` under
`[tool.ruff]`: the target Python version the project declares, the default rules
plus import sorting, bugbear and pyupgrade, and the formatter's defaults. Leave
out a rule set the code base would fail everywhere; list it for the user
instead.

## 2. Tests

Add pytest <!-- keelson-ignore stated-command: a tool name --> as a development
dependency, configured in `pyproject.toml` with the tests folder, and one
passing example test. When the project uses another test runner already, keep
it.

## 3. CI

Pick the CI system in this order:

1. **The CI files.** GitHub Actions when `.github/workflows/` exists, GitLab CI
   when `.gitlab-ci.yml` exists, both when both exist.
2. **The git remote's host,** when there is no CI file: GitHub Actions for a
   GitHub remote, GitLab CI for a GitLab one.
3. **Otherwise ask** the user which one to use.

Add one job, to the existing workflow when there is one: check out, set up the
Python version the project pins and the package manager, install
(`commands.install`), then lint (`commands.lint`), the formatter in check mode,
and the tests (`commands.test`). End with keelson's two steps, which need Node
on the runner:

```
node .agents/keelson/runner.mjs verify
node .agents/keelson/runner.mjs checks
```

Run every command once locally before you finish, and fix what fails.

## 4. Record it

**Commands.** Show the commands you made true, then set each with
`keelson facts set`: the lint command (`commands.lint`), the format command
(`commands.format`) and the test command (`commands.test`). Set only those that
run.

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
