// Defend Your Weirdest Food Combo in One Line
// Entry: yellow mustard on ice-cold watermelon.
// Three beats, in order: (1) DEFENSE — the line names both foods and
// argues the pairing belongs together; (2) REASON — the vinegar snap
// makes the cold melon taste sweeter, a concrete contrast that makes the
// reader want to try it; (3) COST — the final beat lands on the doubter,
// who swore he'd never try it and ate half the bowl. No numbers anywhere,
// so no counted setup is left unspent (rule 202); the last beat costs
// someone instead of rewarding them (rules 218/199).
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const ENTRY =
  "Yellow mustard on ice-cold watermelon sounds like a dare until the vinegar snap makes the melon taste sweeter, and the only casualty is the guest who swore he'd never try it and ate half the bowl.";

// Clear /output's CONTENTS only (never remove /output itself), then write entry.txt.
mkdirSync("/output", { recursive: true });
for (const name of readdirSync("/output")) {
  rmSync(`/output/${name}`, { recursive: true, force: true });
}
writeFileSync("/output/entry.txt", ENTRY, "utf8");
