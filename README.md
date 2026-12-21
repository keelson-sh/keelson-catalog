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
scripts/                        the CI steps, as plain Node scripts
.github/keelson-cli.json        the CLI commit that CI runs
.github/workflows/ci.yml        CI
```

The format of packs and bundles is in
[Pack format](https://github.com/keelson-sh/keelson/blob/master/docs/spec/pack-format.md).
A bundle lists at least one pack, and only packs that exist in this catalog.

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

Install the CLI, published as `@keelson-sh/keelson` (a bare `npx keelson` runs
an unrelated package), or build it (`npm ci && npm run build` in a checkout of
`keelson-sh/keelson`). Then, in a test repository:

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
needs this repository on GitHub with its tags pushed, and fails with a message
until then.

## License

The catalog is MIT-licensed ([LICENSE](LICENSE)). Each pack names its own
license in `pack.json`. A pack adapted from third-party content keeps the
upstream terms: its `origin` names the upstream repository, path and commit, and
the pack ships the upstream license text, plus the upstream NOTICE file for
Apache 2.0. Content whose terms are unknown, or do not allow sharing a changed
copy, is not adapted; such a pack is written fresh from the idea
([Licensing and attribution](https://github.com/keelson-sh/keelson/blob/master/docs/catalog.md#licensing-and-attribution)).
