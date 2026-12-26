import { writeFileSync } from "node:fs";

const line =
  "Five more minutes and I swear I'll get up, make coffee, and become the kind of person who doesn't negotiate with a clock at 6:47 a.m.";

writeFileSync("/output/entry.txt", line);
