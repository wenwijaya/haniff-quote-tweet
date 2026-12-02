// main.ts — quote-tweet entry for the HanifF X engagement bounty.
// Reads POST.json (the quote-tweet record: {"url": "<post address>"}),
// validates it, copies it into the output directory, and prints a short
// summary. Node standard library only; no network, no dependencies.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir: string = dirname(fileURLToPath(import.meta.url));

function findPostFile(): string {
  const candidates: string[] = [
    join(scriptDir, "POST.json"),
    join(process.cwd(), "POST.json"),
  ];
  for (const candidate of candidates) {
    if (existsSync(candidate)) {
      return candidate;
    }
  }
  throw new Error(
    "POST.json not found next to main.ts or in the working directory",
  );
}

function readPost(): { post: Record<string, unknown>; path: string } {
  const path: string = findPostFile();
  const raw: string = readFileSync(path, "utf8");
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error("POST.json is not valid JSON");
  }
  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error(
      'POST.json must be a JSON object like {"url": "https://x.com/<handle>/status/<id>"}',
    );
  }
  const post = parsed as Record<string, unknown>;
  if (typeof post.url !== "string" || post.url.length === 0) {
    throw new Error(
      'POST.json must have a non-empty string "url" field with the quote-tweet address',
    );
  }
  // A placeholder address is expected until the user posts the quote-tweet,
  // so a not-yet-live url only warns here; the summary reports it too.
  // The hard checks above (present, non-empty string) already passed.
  if (
    post.url.startsWith("http") &&
    !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post.url)
  ) {
    console.warn(
      'warning: POST.json "url" is not a live X status link yet (placeholder?)',
    );
  }
  if (post.text !== undefined && typeof post.text !== "string") {
    throw new Error('POST.json "text" field must be a string when present');
  }
  if (post.playCode !== undefined && typeof post.playCode !== "string") {
    throw new Error('POST.json "playCode" field must be a string when present');
  }
  return { post, path };
}

function sortKeys(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(sortKeys);
  }
  if (value !== null && typeof value === "object") {
    const record = value as Record<string, unknown>;
    const sorted: Record<string, unknown> = {};
    for (const key of Object.keys(record).sort()) {
      sorted[key] = sortKeys(record[key]);
    }
    return sorted;
  }
  return value;
}

function main(): void {
  const { post } = readPost();
  const outDir: string =
    process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
  mkdirSync(outDir, { recursive: true });
  const outPath: string = join(outDir, "POST.json");
  // Deterministic copy: the same POST.json fields with keys sorted, so the
  // output bytes are identical on every run.
  writeFileSync(outPath, `${JSON.stringify(sortKeys(post), null, 2)}\n`, "utf8");
  const fieldCount: number = Object.keys(post).length;
  const looksLive: boolean = /^https:\/\/x\.com\/[^/]+\/status\/\d+/.test(
    post.url,
  );
  console.log(
    `quote-tweet entry OK: ${fieldCount} field(s) in POST.json, ` +
      `url ${looksLive ? "is a live X status link" : "is still a placeholder"}, ` +
      `copied to ${outPath}`,
  );
}

main();
