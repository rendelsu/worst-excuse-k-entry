import { mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);
mkdirSync("/output", { recursive: true, mode: 0o755 });

const excuse =
  "I was trapped under a fallen bookshelf typing with my nose, and after 47 tries 'k' was the only letter that didn't call the police.";

writeFileSync("/output/entry.txt", excuse, { mode: 0o644 });
