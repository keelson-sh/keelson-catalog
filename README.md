# keelson-catalog

The official catalog of [keelson](https://github.com/keelson-sh/keelson) packs.
keelson treats this repository as the source named `official`: a source is
official when its URL is `github.com/keelson-sh/keelson-catalog`
([Sources and trust](https://github.com/keelson-sh/keelson/blob/master/docs/spec/sources-and-trust.md)).
Forks and mirrors are ordinary sources. What the catalog contains, and why, is
in
[Official catalog](https://github.com/keelson-sh/keelson/blob/master/docs/catalog.md).

## Layout

```
packs/<pack>/pack.json          one folder per pack
bundles/<bundle>/bundle.json    the packs a bundle subscribes a repository to
catalog.json                    the index keelson browse reads: categories, roles,
                                each pack's entry and the listed outside skills
scripts/                        the CI steps, as plain Node scripts
.github/keelson-cli.json        the CLI commit that CI runs
.github/workflows/ci.yml        CI
.github/workflows/release.yml   tags new versions on master
```

The format of packs, bundles and the index is in
[Pack format](https://github.com/keelson-sh/keelson/blob/master/docs/spec/pack-format.md).
A bundle lists at least one pack, and only packs that exist in this catalog.

## Packs and bundles

Every pack, by the bundle that lists it. `keelson browse` shows the same packs
as a tree by category, from `catalog.json`. A stack bundle has a `stack`, and
`init` does not offer it: kickoff proposes it once the stack is decided, and
`adopt` finds it from the repository's files. Keep this list in step with
`packs/` and `bundles/`.

### `core`

The packs every repository gets; init always installs it.

| Pack                 | What it is                                                                                                                                                                                                                                                     |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `kickoff`            | A skill that interviews the user about a new project before any code exists, writes the brief, scenarios, brand, decisions, glossary and facts as small indexed documents, and scaffolds the project with its stack's official generator, one phase at a time. |
| `grilling`           | A skill for interviewing the user about a plan or an idea until both share one understanding: a recommended answer per question, facts looked up, nothing assumed silently, answers played back.                                                               |
| `first-backlog`      | A skill that turns a confirmed project brief into a short ordered list of one-session tasks for the first milestone, each with its outcome and how to tell it is done.                                                                                         |
| `discover`           | A skill that reads an existing codebase, drafts project-owned rules for the conventions it actually follows, each with the files that show it, and writes the ones the user confirms.                                                                          |
| `read-only-guard`    | Tells the agent, right after it edits a file an installed pack owns, that the edit will fail verify and that changing the file means forking its pack.                                                                                                         |
| `working-agreements` | Three rules: decisions made with the user are written into the repository, one file each; the agent asks one clear question instead of guessing; and the project's documents stay small files in indexed folders.                                              |
| `find-packs`         | A skill that finds packs fitting the project in the catalogs it uses, explains them in the user's language and adds the ones the user picks.                                                                                                                   |

### `software-engineering`

Everyday engineering packs for any stack.

| Pack                  | What it is                                                                                                                                                                       |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `git-guard`           | Blocks git commands that throw away work that cannot be recovered, rewrite shared history, or push to the default branch, before an agent runs them.                             |
| `engineering-quality` | An always-on rule: a definition of done in proportion to the change, from a typo to a migration.                                                                                 |
| `implement-feature`   | A skill that builds a change from a named data shape: the data and its invariants first, then the interface, then code and tests, then proof that it works.                      |
| `tdd`                 | A skill for test-first development: a failing test seen failing, the least code that passes it, a cleanup with the tests green, plus a reference on writing tests that can fail. |
| `fix-bug`             | A skill that fixes a bug from its root cause: a command that reproduces it, a shrunk repro, ranked hypotheses tested one at a time, then a fix with a regression test.           |
| `code-review`         | A skill for asking for a code review and acting on one: a brief for the reviewer, then each comment checked against the code before it is fixed or answered with reasons.        |

### `websites-marketing`

Packs for a website's copy, search health and structure.

| Pack                | What it is                                                                                                                                                                                                  |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `copywriting`       | A skill that writes and rewrites marketing page copy: it diagnoses the input first, drafts in locked units, keeps every claim supportable and removes phrasing that reads as generated.                     |
| `seo-audit`         | A skill that audits a website for search engines in order of impact, from crawling and indexing to on-page content, with references for multilingual and local sites and for pages close to the first page. |
| `site-architecture` | A skill that plans a website's pages, hierarchy, navigation, URLs and internal links, with references for each site type, navigation patterns, diagrams, platforms and migrations.                          |

### `typescript-react`

Packs for building and testing web interfaces. Stack: typescript, react.

| Pack                     | What it is                                                                                                                                                                                                                             |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `typescript`             | A rule for TypeScript files: types that tell the truth, data checked where it enters, states the compiler can check, and no silenced errors.                                                                                           |
| `react`                  | A rule for React files and a skill for writing and reviewing components: pure renders, few effects, measured performance, and component APIs built by composition.                                                                     |
| `frontend-design`        | A skill that gives an interface a deliberate visual identity instead of generated-looking defaults: a design plan checked against the brief, then built and critiqued.                                                                 |
| `webapp-testing`         | A skill that tests a web app in a real browser through the Playwright MCP server: start the app, look at the rendered page, act on what is there, and check the result and the console.                                                |
| `typescript-react-setup` | The typescript-react bundle's setup skill: sets up ESLint, Prettier, TypeScript in strict mode and a CI workflow that runs the project's checks and keelson's verify, then records the commands and the project's testing conventions. |

### `python-django`

Packs for server-side code and its tests. Stack: python, django.

| Pack                  | What it is                                                                                                                                                                                                                          |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `django`              | A rule for Django projects: migrations that ship with model changes, queries without N+1, validated input, atomic writes, secrets out of code and the security defaults left on.                                                    |
| `testing`             | A rule for test files in any stack: what deserves a test, the level to test it at, test data and fakes, flaky tests, and coverage judged by cases rather than a percentage.                                                         |
| `python-django-setup` | The python-django bundle's setup skill for Python: sets up ruff for lint and format, pytest and a CI workflow that runs the project's checks and keelson's verify, then records the commands and the project's testing conventions. |

### In no bundle

Language-specific packs, found with `keelson browse --language <tag>` or the
`find-packs` skill.

| Pack              | What it is                                                                                                                                                                                         |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `persian-writing` | A rule for writing Persian text: ask how names are spelled and which register to use, then keep to it, with the half-space, Persian letters, punctuation and digits used correctly. Languages: fa. |

## Publishing a version

Nobody tags by hand. A version exists when CI tags it:

1. A pull request changes a pack or a bundle and raises its `version` in the
   same change, following
   [Version numbers](https://github.com/keelson-sh/keelson/blob/master/docs/spec/pack-format.md#version-numbers).
2. CI validates the whole catalog with `keelson validate . --strict` and checks
   the version rules against the existing tags: content changed without a new
   version fails, and so does a major-level change without a major version. It
   then installs each bundle from the checkout into a fresh repository and
   prints each bundle's passive context cost.
3. After the merge to `master` and CI passing there, the Release workflow
   (`.github/workflows/release.yml`) runs `keelson release --yes`, which creates
   the tag `keelson/<name>/v<version>` for each changed pack and bundle, and
   pushes the tags.
4. The Release workflow then installs every bundle from this repository's URL at
   the new tags, packs with hooks, MCP entries and checks included, and runs
   `keelson verify`.

CI builds the CLI from the commit of `keelson-sh/keelson` that
`.github/keelson-cli.json` names, and its findings block a merge. A second run
uses the CLI's `master` and is for information only. Moving the pin is a change
to that file
([ADR 0074](https://github.com/keelson-sh/keelson/blob/master/docs/adr/0074-catalog-ci-runs-the-cli-from-a-pinned-commit.md)).

A pull request that changes only Markdown at the repository root, such as this
README, skips those steps, because no check reads it. The two Check jobs still
report, so the pull request can merge. A push to `master` always runs
everything.

The default branch, `master`, has a ruleset: no deletion, no force push, a pull
request for every change, and the check `Check (pinned CLI)` must pass. A second
ruleset on `refs/tags/keelson/*` blocks creating, moving and deleting tags,
except through a deploy key. The release job pushes the tags with a write deploy
key, stored as the secret `RELEASE_DEPLOY_KEY` of the `release` environment,
which only `master` can use. The job's own token is read-only, and no other job
sees the key. A deploy key is used because the GitHub Actions app cannot bypass
a ruleset
([Recommended protections](https://github.com/keelson-sh/keelson/blob/master/docs/spec/sources-and-trust.md#recommended-protections-for-the-catalog-repository)).

## Trying a pack from a local checkout

Install the CLI with `npm install -g @keelson-sh/keelson`, or build it
(`npm ci && npm run build` in a checkout of `keelson-sh/keelson`, then run
`node <checkout>/dist/cli/bin.js` in place of `keelson`). Without the install, a
bare `npx keelson` does not run it: the unscoped name `keelson` on npm belongs
to another account. Then, in a test repository:

```
keelson source add dev ../keelson-catalog
keelson add dev/git-guard
```

A pack with hooks, MCP entries or checks asks for a yes before it installs from
a local folder. Do not commit the result: `keelson verify` fails on a lockfile
that points at a local folder.

Each CI step runs locally against a built CLI:

```
export KEELSON_CLI=../keelson/dist/cli/bin.js
node "$KEELSON_CLI" validate . --strict
node scripts/release.mjs            # the version rules; creates no tag
node scripts/local-install.mjs      # install each bundle, print its cost
node --test "scripts/*.test.mjs"    # the scripts' own tests
```

`scripts/release.mjs` reads the tags in your clone, so fetch them first. Its
`--tag` option creates tags; leave it to CI. `scripts/official-install.mjs`
installs from this repository's URL on GitHub at the pushed tags, so it tests
only what is already released; the Release workflow runs it.

## License

The catalog is MIT-licensed ([LICENSE](LICENSE)). Each pack names its own
license in `pack.json`. A pack adapted from third-party content keeps the
upstream terms: its `origin` names the upstream repository, path and commit, and
the pack ships the upstream license text, plus the upstream NOTICE file for
Apache 2.0. Content whose terms are unknown, or do not allow sharing a changed
copy, is not adapted; such a pack is written fresh from the idea
([Licensing and attribution](https://github.com/keelson-sh/keelson/blob/master/docs/catalog.md#licensing-and-attribution)).
