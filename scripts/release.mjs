// Runs `keelson release` at the root of this catalog checkout (ADR 0048 in
// the CLI repository): it validates the whole catalog with --strict and checks
// the version rules (version-not-raised, major-not-raised) against the
// repository's own keelson/<name>/v<version> tags. The checkout needs its full
// history and tags.
//
// Usage: KEELSON_CLI=<cli>/dist/cli/bin.js node scripts/release.mjs [--tag [--push]]
//
// Without --tag (pull requests): runs release without --yes, which checks
// everything and creates no tag, and lists the tags a merge would create.
// With --tag (the master branch): runs release --yes, which creates the tags
// at HEAD. With --push it also pushes them to origin. Nobody tags by hand.
// The created tags go to GITHUB_OUTPUT as `tags`, separated by spaces.
// Exits 1 on a validation error, a version-rule failure or a refusal.

import { pathToFileURL } from "node:url";
import {
  appendGithubFile,
  CATALOG_ROOT,
  git,
  keelsonJson,
  run,
  ScriptError,
} from "./lib.mjs";

/** One finding as one line, followed by its fix. */
function findingLines(finding) {
  return [
    `  ${finding.severity} ${finding.rule} ${finding.file}:${finding.line}: ${finding.message}`,
    `    ${finding.fix}`,
  ];
}

/**
 * What a `keelson release --json` run means: `{ ok, tags, lines }`. `ok` is
 * false on a failure or a refusal; `tags` lists the tags created (with --yes)
 * or that would be created (without); `lines` is the text to print.
 */
export function readRelease({ code, report, stdout, stderr }, tagging) {
  if (report === null)
    return {
      ok: false,
      tags: [],
      lines: [
        `keelson release refused (exit ${code}).`,
        `${stdout}${stderr}`.trimEnd(),
      ],
    };
  const findings = (report.validation?.findings ?? []).flatMap(findingLines);
  const tags = (report.data?.tags ?? report.tags ?? []).map((tag) =>
    typeof tag === "string" ? tag : tag.tag,
  );
  const commit = report.data?.commit ?? report.commit;
  switch (report.outcome) {
    case "unchanged":
      return {
        ok: code === 0,
        tags: [],
        lines: [
          ...findings,
          `Nothing to release at ${commit}: every pack and bundle is tagged at the version it names.`,
        ],
      };
    case "needs-yes":
      return {
        ok: !tagging,
        tags,
        lines: [
          ...findings,
          `The version rules pass at ${commit}. Merging creates ${tags.length} tag(s):`,
          ...tags.map((tag) => `  ${tag}`),
        ],
      };
    case "applied":
      return {
        ok: code === 0 && tagging,
        tags,
        lines: [
          ...findings,
          `Created ${tags.length} tag(s) at ${commit}:`,
          ...tags.map((tag) => `  ${tag}`),
        ],
      };
    default:
      return {
        ok: false,
        tags: [],
        lines: [
          ...findings,
          `keelson release failed (outcome ${report.outcome}, exit ${code}); no tag was created.`,
          stderr.trimEnd(),
        ],
      };
  }
}

async function main() {
  const flags = new Set(process.argv.slice(2));
  for (const flag of flags)
    if (flag !== "--tag" && flag !== "--push")
      throw new ScriptError(
        `Unknown option ${flag}. Use --tag, or --tag --push.`,
      );
  const tagging = flags.has("--tag");
  if (flags.has("--push") && !tagging)
    throw new ScriptError("--push needs --tag.");

  const result = readRelease(
    keelsonJson(tagging ? ["release", "--yes"] : ["release"], CATALOG_ROOT),
    tagging,
  );
  console.log(result.lines.filter((line) => line !== "").join("\n"));
  if (!result.ok) return 1;
  if (tagging) {
    appendGithubFile("GITHUB_OUTPUT", `tags=${result.tags.join(" ")}\n`);
    if (flags.has("--push") && result.tags.length > 0) {
      git(
        ["push", "origin", ...result.tags.map((tag) => `refs/tags/${tag}`)],
        CATALOG_ROOT,
      );
      console.log(`Pushed ${result.tags.length} tag(s) to origin.`);
    }
  }
  return 0;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href)
  await run(main);
