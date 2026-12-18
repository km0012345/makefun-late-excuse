// Entrypoint for the make.fun one-line bounty: writes the excuse to
// /output/entry.txt, where the gate and the pairwise judge read it.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late — my GPS kept saying 'recalculating,' so I figured we were in couples therapy and it needed space to find itself.";

// Normalize to exactly one line with a single trailing newline so the
// gate's line/character count is deterministic on every run.
const entry = excuse.replace(/\s+/g, " ").trim() + "\n";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
