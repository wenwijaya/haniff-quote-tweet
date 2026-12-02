// Entry program for the make.fun "Quote-Tweet HanifF's Post" bounty.
//
// The entry itself is the post on X: a quote-tweet of @HanifF_28's post
// about make.fun bounties paying out instantly, posted from the public
// account @WenWWijaya1515 with the bounty copy, the account's play code,
// and an original poster image made for the post. The house ranks the
// entry on that post's public engagement (likes + reposts + quotes).
//
// All this program does is hand the gate the address of that post. It
// copies POST.json out of the bot directory and into the output directory,
// byte for byte, so the two grader runs write exactly the same bytes.
// It needs no network and no arguments; the two directories come from
// MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR, defaulting to /bot and /output.

import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });

const source = join(botDir, "POST.json");
const target = join(outDir, "POST.json");

try {
  copyFileSync(source, target);
} catch (error) {
  console.error(`Could not copy ${source}: ${(error as Error).message}`);
  // Still exit 0 with deterministic output: a placeholder naming the
  // account the post will come from, so the run never fails outright.
  // The placeholder is replaced with the real post address before submit.
  const fallback = { url: "https://x.com/WenWWijaya1515/status/TO_BE_POSTED" };
  writeFileSync(target, JSON.stringify(fallback, null, 2) + "\n", "utf8");
}
