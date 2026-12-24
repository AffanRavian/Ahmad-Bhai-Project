import { readdir } from "node:fs/promises";
import { findPlaceholders } from "./find-placeholders.ts";

const contentFolder = new URL("../src/content/", import.meta.url);
const files = (await readdir(contentFolder, { recursive: true })).filter((file) =>
  file.endsWith(".ts"),
);

let total = 0;
for (const file of files.sort()) {
  const content: Record<string, unknown> = await import(
    new URL(file.replaceAll("\\", "/"), contentFolder).href
  );
  const found = Object.entries(content).flatMap(([name, value]) => findPlaceholders(value, name));
  if (found.length === 0) continue;

  total += found.length;
  console.error(`src/content/${file}`);
  for (const path of found) console.error(`  - ${path}`);
}

if (total > 0) {
  console.error(`\n${total} placeholder(s) still to replace.`);
  process.exitCode = 1;
} else {
  console.log("No placeholders left.");
}
