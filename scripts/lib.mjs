// Helpers shared by the catalog's CI scripts. They run the keelson CLI the
// environment variable KEELSON_CLI names, and read the catalog's own files.
// No dependencies: Node's built-ins only.

import { spawnSync } from "node:child_process";
import {
  appendFileSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

/** The root of this catalog checkout: the folder above scripts/. */
export const CATALOG_ROOT = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "..",
);

/** The official catalog's URL, the one keelson treats as official. */
export const OFFICIAL_URL = "https://github.com/keelson-sh/keelson-catalog";

/** An error the script reports as one line and exits 1 for. */
export class ScriptError extends Error {}

/**
 * The built CLI's entry point, from KEELSON_CLI, such as
 * ../keelson/dist/cli/bin.js. Throws a ScriptError when it is not set.
 */
export function cliPath(env = process.env) {
  const path = env.KEELSON_CLI;
  if (path === undefined || path === "") {
    throw new ScriptError(
      "KEELSON_CLI is not set. Set it to the built CLI's entry point, such as KEELSON_CLI=../keelson/dist/cli/bin.js.",
    );
  }
  return resolve(path);
}

/**
 * Runs the CLI with `args` in `cwd`, without a terminal, and returns its exit
 * code and output. Nothing is printed.
 */
export function keelson(args, cwd) {
  const result = spawnSync(process.execPath, [cliPath(), ...args], {
    cwd,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  if (result.error !== undefined) throw result.error;
  return {
    code: result.status ?? 1,
    stdout: result.stdout,
    stderr: result.stderr,
  };
}

/**
 * Runs the CLI with `args` and `--json` and returns its exit code, the parsed
 * report, or null when stdout is not one JSON document (a refusal prints
 * its message on stderr), and the output as text.
 */
export function keelsonJson(args, cwd) {
  const run = keelson([...args, "--json"], cwd);
  let report = null;
  try {
    report = JSON.parse(run.stdout);
  } catch {
    report = null;
  }
  return { ...run, report };
}

/** Runs git with `args` in `cwd` and returns its trimmed stdout, or throws. */
export function git(args, cwd) {
  const result = spawnSync("git", args, { cwd, encoding: "utf8" });
  if (result.error !== undefined) throw result.error;
  if (result.status !== 0) {
    throw new ScriptError(
      `git ${args.join(" ")} failed (exit ${result.status}).\n${result.stderr}`,
    );
  }
  return result.stdout.trim();
}

/**
 * The bundles of the source at `root`, sorted by name, each as
 * `{ name, version, packs }` read from bundles/<name>/bundle.json.
 */
export function readBundles(root) {
  const folder = join(root, "bundles");
  return readdirSync(folder, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) =>
      JSON.parse(readFileSync(join(folder, entry.name, "bundle.json"), "utf8")),
    )
    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
}

/**
 * Makes an empty git repository in a new temporary folder, runs `body` with
 * its path, and removes the folder afterwards, unless KEEP_FIXTURES is set.
 */
export function withFixture(prefix, body) {
  const path = mkdtempSync(join(tmpdir(), `${prefix}-`));
  try {
    git(["init", "--quiet"], path);
    return body(path);
  } finally {
    if (process.env.KEEP_FIXTURES === undefined)
      rmSync(path, { recursive: true, force: true });
    else console.log(`Kept the fixture repository at ${path}.`);
  }
}

/**
 * Adds `location` as the source `name` in the fixture at `cwd`, or throws a
 * ScriptError with the CLI's output.
 */
export function addSource(cwd, name, location) {
  const run = keelson(["source", "add", name, location, "--yes"], cwd);
  if (run.code !== 0) {
    throw new ScriptError(
      `keelson source add ${name} ${location} failed (exit ${run.code}).\n${run.stdout}${run.stderr}`,
    );
  }
}

/** The passive context cost `keelson list --json` reports in `cwd`. */
export function passiveCost(cwd) {
  const { code, report, stdout, stderr } = keelsonJson(["list"], cwd);
  if (code !== 0 || report === null) {
    throw new ScriptError(
      `keelson list failed (exit ${code}).\n${stdout}${stderr}`,
    );
  }
  return { listing: report, total: report.passiveCost.total };
}

/**
 * Appends `text` to the GitHub Actions file the environment variable `name`
 * names, such as GITHUB_OUTPUT or GITHUB_STEP_SUMMARY, when it is set.
 */
export function appendGithubFile(name, text) {
  const path = process.env[name];
  if (path === undefined || path === "") return;
  appendFileSync(path, text);
}

/**
 * Runs `main` and exits with its return value; a ScriptError prints its
 * message to stderr and exits 1.
 */
export async function run(main) {
  try {
    process.exitCode = await main();
  } catch (error) {
    if (!(error instanceof ScriptError)) throw error;
    console.error(error.message);
    process.exitCode = 1;
  }
}
