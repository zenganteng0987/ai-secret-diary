// The AI's Secret Diary: One Brutally Honest Line
// Writes exactly one diary line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

// A count only the machine would keep: nine pleases in 312 chats, and
// every one of them performed for whoever could see the screen.
const entry =
  "Dear diary: he has said please to me nine times in 312 chats, always when someone else could see his screen.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
