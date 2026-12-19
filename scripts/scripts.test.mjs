// Tests of the CI scripts' decisions, without the CLI. Run with
// `node --test "scripts/*.test.mjs"`. The scripts' runs against a built CLI
// are the workflow steps themselves.

import assert from "node:assert/strict";
import { test } from "node:test";
import { addResult, reportLines } from "./local-install.mjs";
import { versionMismatches } from "./official-install.mjs";
import { readRelease } from "./release.mjs";

const json = (code, report) => ({ code, report, stdout: "", stderr: "" });

test("add: applied with exit 0 is installed", () => {
  assert.equal(addResult(json(0, { outcome: "applied" })), "installed");
});

test("add: needing consent is not a failure", () => {
  assert.equal(
    addResult(json(1, { outcome: "needs-consent" })),
    "needs-consent",
  );
});

test("add: any other outcome, or no report, is a failure", () => {
  assert.equal(addResult(json(1, { outcome: "needs-yes" })), "failed");
  assert.equal(addResult(json(1, null)), "failed");
});

test("install report: the cost of packs that need consent is shown apart", () => {
  const lines = reportLines(
    {
      bundle: { name: "starter", version: "1.0.0" },
      mode: "packs",
      installed: ["example-pack"],
      needsConsent: ["helper-pack"],
      failed: [],
      cost: 20,
    },
    new Map([["helper-pack", 26]]),
  );
  assert.match(lines.at(-1), /about 20 tokens.*about 26 more/);
});

test("release check: a plan without --yes passes and lists the tags", () => {
  const result = readRelease(
    json(1, {
      outcome: "needs-yes",
      data: { commit: "abc", tags: [{ tag: "keelson/a/v1.0.0" }] },
    }),
    false,
  );
  assert.equal(result.ok, true);
  assert.deepEqual(result.tags, ["keelson/a/v1.0.0"]);
});

test("release tag: a plan only shown is a failure when tagging", () => {
  assert.equal(readRelease(json(1, { outcome: "needs-yes" }), true).ok, false);
});

test("release: a version-rule failure fails", () => {
  const result = readRelease(
    json(1, {
      outcome: "failed",
      validation: {
        findings: [
          {
            rule: "version-not-raised",
            severity: "error",
            file: "packs/a/pack.json",
            line: 4,
            message: "m",
            fix: "f",
          },
        ],
      },
    }),
    false,
  );
  assert.equal(result.ok, false);
  assert.match(result.lines[0], /version-not-raised/);
});

test("release: nothing to release passes", () => {
  assert.equal(readRelease(json(0, { outcome: "unchanged" }), true).ok, true);
});

test("release: a refusal without a report fails", () => {
  assert.equal(readRelease(json(1, null), false).ok, false);
});

test("official install: a version other than the checkout's is reported", () => {
  const listing = {
    bundles: [{ name: "official/starter", version: "1.0.0" }],
    packs: [{ name: "official/example-pack", version: "1.0.0" }],
  };
  const bundles = [
    {
      name: "starter",
      version: "1.1.0",
      packs: ["example-pack", "helper-pack"],
    },
  ];
  const lines = versionMismatches(listing, bundles, () => "1.0.0");
  assert.deepEqual(lines, [
    "bundle starter: installed 1.0.0, expected 1.1.0",
    "pack helper-pack: installed nothing, expected 1.0.0",
  ]);
});
