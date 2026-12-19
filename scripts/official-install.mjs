// The master-branch install test (ADR 0075 in the CLI repository). After the
// release job has pushed the new tags: a fresh fixture repository, the
// official catalog's URL as the source `official`, every bundle added with
// --yes, packs with hooks, MCP entries and checks included, then
// `keelson verify`. Each bundle and pack must be installed at the version
// this checkout's manifests name, which the new tags publish.
//
// Usage: KEELSON_CLI=<cli>/dist/cli/bin.js node scripts/official-install.mjs [<tag>...]
// Each <tag> given, such as the release job's output, must exist on the
// official repository. Exits 1 when the repository cannot be reached, a tag
// is missing, an install fails, a version differs, or verify fails.

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { spawnSync } from "node:child_process";
import {
  addSource,
  CATALOG_ROOT,
  keelson,
  OFFICIAL_URL,
  passiveCost,
  readBundles,
  run,
  ScriptError,
  withFixture,
} from "./lib.mjs";

/** How long git may take to list the official repository's tags. */
const LS_REMOTE_TIMEOUT_MS = 60_000;

/**
 * The keelson tags of the official repository, or a ScriptError saying that
 * it cannot be reached.
 */
function officialTags() {
  const result = spawnSync(
    "git",
    ["ls-remote", "--tags", OFFICIAL_URL, "refs/tags/keelson/*"],
    {
      encoding: "utf8",
      timeout: LS_REMOTE_TIMEOUT_MS,
      env: { ...process.env, GIT_TERMINAL_PROMPT: "0" },
    },
  );
  if (result.error !== undefined || result.status !== 0) {
    throw new ScriptError(
      `The official catalog at ${OFFICIAL_URL} cannot be reached, so nothing was installed.\n` +
        "This test needs the public GitHub repository with its pushed tags; it cannot run before that repository exists.\n" +
        `${result.error?.message ?? result.stderr}`.trimEnd(),
    );
  }
  return new Set(
    result.stdout
      .split("\n")
      .filter((line) => line !== "")
      .map((line) =>
        line
          .split("\t")[1]
          .replace(/^refs\/tags\//, "")
          .replace(/\^\{\}$/, ""),
      ),
  );
}

/** The version of the pack `name` in this checkout. */
function packVersion(name) {
  return JSON.parse(
    readFileSync(join(CATALOG_ROOT, "packs", name, "pack.json"), "utf8"),
  ).version;
}

/**
 * The differences between what `listing` (keelson list --json) shows and
 * the versions this checkout names for `bundles` and their packs, as lines.
 */
export function versionMismatches(listing, bundles, versionOf) {
  const lines = [];
  const bundleVersions = new Map(
    listing.bundles.map((b) => [b.name, b.version]),
  );
  const packVersions = new Map(listing.packs.map((p) => [p.name, p.version]));
  for (const bundle of bundles) {
    const shown = bundleVersions.get(`official/${bundle.name}`);
    if (shown !== bundle.version)
      lines.push(
        `bundle ${bundle.name}: installed ${shown ?? "nothing"}, expected ${bundle.version}`,
      );
    for (const pack of bundle.packs) {
      const want = versionOf(pack);
      const got = packVersions.get(`official/${pack}`);
      if (got !== want)
        lines.push(
          `pack ${pack}: installed ${got ?? "nothing"}, expected ${want}`,
        );
    }
  }
  return lines;
}

async function main() {
  const wanted = process.argv
    .slice(2)
    .flatMap((arg) => arg.split(/\s+/))
    .filter(Boolean);
  const published = officialTags();
  const missing = wanted.filter((tag) => !published.has(tag));
  if (missing.length > 0)
    throw new ScriptError(
      `These tags are not on ${OFFICIAL_URL}:\n${missing.map((t) => `  ${t}`).join("\n")}`,
    );

  const bundles = readBundles(CATALOG_ROOT);
  return withFixture("official-install", (fixture) => {
    addSource(fixture, "official", OFFICIAL_URL);
    let failed = 0;
    for (const bundle of bundles) {
      const add = keelson(["add", `official/${bundle.name}`, "--yes"], fixture);
      if (add.code === 0) {
        console.log(`installed  official/${bundle.name}`);
      } else {
        failed += 1;
        console.log(
          `FAILED     official/${bundle.name} (exit ${add.code})\n${add.stdout}${add.stderr}`,
        );
      }
    }
    const { listing, total } = passiveCost(fixture);
    const mismatches = versionMismatches(listing, bundles, packVersion);
    for (const line of mismatches) console.log(`VERSION    ${line}`);
    console.log(
      `Passive context cost of all bundles: about ${total} tokens in every session.`,
    );

    const verify = keelson(["verify"], fixture);
    process.stdout.write(verify.stdout);
    process.stderr.write(verify.stderr);
    console.log(
      verify.code === 0
        ? "verify passed."
        : `verify failed (exit ${verify.code}).`,
    );

    return failed > 0 || mismatches.length > 0 || verify.code !== 0 ? 1 : 0;
  });
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href)
  await run(main);
