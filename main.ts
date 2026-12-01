import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "1 star — booked the quiet planet, got 8 billion neighbours and a moon staring through my window all night.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
