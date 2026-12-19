// The pull request install test (ADR 0075 in the CLI repository). For each
// bundle: a fresh fixture repository, the catalog checkout added as a
// local-folder source, `keelson add <bundle> --yes`, then the bundle's
// passive context cost from `keelson list`.
//
// keelson gives no consent in a run with --yes, and a plan is all or
// nothing, so a bundle with a pack that has hooks, MCP entries or checks
// installs nothing from a local folder. The script then adds the bundle's
// packs one by one: a pack that needs consent is reported as such, not as
// a failure, and every other pack must install. Those packs install from
// the official URL after they are tagged (official-install.mjs).
//
// Usage: KEELSON_CLI=<cli>/dist/cli/bin.js node scripts/local-install.mjs [<source>]
// <source> defaults to this checkout. Exits 1 when a pack fails to install.

import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import {
  addSource,
  appendGithubFile,
  CATALOG_ROOT,
  keelsonJson,
  passiveCost,
  readBundles,
  run,
  ScriptError,
  withFixture,
} from "./lib.mjs";

/** The source name the checkout gets in each fixture repository. */
const SOURCE = "dev";

/**
 * What one `keelson add --json` run means for the install test:
 * "installed", "needs-consent" or "failed".
 */
export function addResult({ code, report }) {
  if (report === null) return "failed";
  if (
    code === 0 &&
    (report.outcome === "applied" || report.outcome === "unchanged")
  )
    return "installed";
  if (report.outcome === "needs-consent") return "needs-consent";
  return "failed";
}

/** The output of a failed run, indented, for the report. */
function failureText({ code, stdout, stderr }) {
  return `exit ${code}\n${stdout}${stderr}`
    .trimEnd()
    .split("\n")
    .map((line) => `      ${line}`)
    .join("\n");
}

/**
 * Installs `bundle` from the source at `source` into a fresh fixture and
 * returns `{ bundle, mode, installed, needsConsent, failed, cost }`, where
 * mode is "bundle" when the bundle installed whole and "packs" when its packs
 * were added one by one, and each failure holds the pack and the output.
 */
export function installBundle(source, bundle) {
  return withFixture(`install-${bundle.name}`, (fixture) => {
    addSource(fixture, SOURCE, source);
    const whole = keelsonJson(
      ["add", `${SOURCE}/${bundle.name}`, "--yes"],
      fixture,
    );
    const result = {
      bundle,
      mode: "bundle",
      installed: [],
      needsConsent: [],
      failed: [],
    };
    switch (addResult(whole)) {
      case "installed":
        result.installed.push(...bundle.packs);
        break;
      case "failed":
        result.failed.push({ pack: bundle.name, output: failureText(whole) });
        break;
      case "needs-consent":
        result.mode = "packs";
        for (const pack of bundle.packs) {
          const single = keelsonJson(
            ["add", `${SOURCE}/${pack}`, "--yes"],
            fixture,
          );
          const outcome = addResult(single);
          if (outcome === "installed") result.installed.push(pack);
          else if (outcome === "needs-consent") result.needsConsent.push(pack);
          else result.failed.push({ pack, output: failureText(single) });
        }
        break;
    }
    return { ...result, cost: passiveCost(fixture).total };
  });
}

/**
 * Each pack's passive cost as the validator estimates it, by name, from
 * `keelson validate <source> --json`; used for packs that need consent and
 * so are not installed for `keelson list` to count.
 */
function validatorCosts(source) {
  const run = keelsonJson(["validate", source, "--strict"], process.cwd());
  if (run.report === null)
    throw new ScriptError(`keelson validate failed.\n${failureText(run)}`);
  return new Map(
    run.report.packs.map((pack) => [pack.name, pack.passiveTokens]),
  );
}

/** The report lines for one bundle's result. */
export function reportLines(result, costs) {
  const { bundle, mode, installed, needsConsent, failed, cost } = result;
  const lines = [`${bundle.name} ${bundle.version}`];
  if (mode === "packs")
    lines.push(
      "  The bundle needs consent as a whole, so its packs were added one by one.",
    );
  for (const pack of installed) lines.push(`  installed      ${pack}`);
  for (const pack of needsConsent)
    lines.push(
      `  needs consent  ${pack} (a local folder's hooks, MCP entries and checks need a yes at a prompt; it installs from the official URL once tagged)`,
    );
  for (const { pack, output } of failed) {
    lines.push(`  FAILED         ${pack}`);
    lines.push(output);
  }
  const pending = needsConsent.reduce(
    (sum, pack) => sum + (costs.get(pack) ?? 0),
    0,
  );
  const note =
    needsConsent.length > 0
      ? `; packs that need consent add about ${pending} more by the validator's estimate`
      : "";
  lines.push(
    `  Passive context cost: about ${cost} tokens in every session, from keelson list${note}.`,
  );
  return lines;
}

async function main() {
  const source = resolve(process.argv[2] ?? CATALOG_ROOT);
  const costs = validatorCosts(source);
  const results = readBundles(source).map((bundle) =>
    installBundle(source, bundle),
  );
  const lines = results.flatMap((result) => [
    ...reportLines(result, costs),
    "",
  ]);
  console.log(lines.join("\n").trimEnd());
  appendGithubFile(
    "GITHUB_STEP_SUMMARY",
    `### Install test\n\n\`\`\`\n${lines.join("\n").trimEnd()}\n\`\`\`\n`,
  );
  const failures = results.reduce((sum, r) => sum + r.failed.length, 0);
  if (failures > 0) {
    console.error(`\n${failures} install(s) failed.`);
    return 1;
  }
  return 0;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href)
  await run(main);
