import { mkdirSync, writeFileSync } from "node:fs";

// Vibe entry: a one-file diner that never closes. The joke lands because
// the codebase itself is the diner — a single main.ts, no imports, serving
// the exact same line every night like a regular who never tips and never leaves.
const line =
  "My codebase gives off a one-file diner vibe: main.ts serves the same joke nightly, no imports, no tips, no closing time.";

// Normalize once: strip a trailing newline so entry.txt holds exactly the
// 120-character line, never a doubled newline if the line ever gains one.
const entry = line.endsWith("\n") ? line.slice(0, -1) : line;

let dir = "/output";
try {
  mkdirSync(dir, { recursive: true });
} catch {
  dir = "output";
  mkdirSync(dir, { recursive: true });
}
writeFileSync(`${dir}/entry.txt`, entry, "utf8");
console.log(entry);
