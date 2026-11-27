import { writeFile } from "node:fs/promises";
import { episodes } from "./scenes.js";

const output = process.argv[2];
if (!output) throw new Error("Usage: node build-android-feed.mjs <output.json>");
await writeFile(output, JSON.stringify({ version: 1, episodes }) + "\n");
