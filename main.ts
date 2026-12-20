import { writeFileSync } from "node:fs";

const line =
  "That's five. Your blanket filed for custody, the cold floor waits barefoot, and your 9 a.m. standup just learned to say your name.";

writeFileSync("/output/entry.txt", line + "\n", "utf8");
