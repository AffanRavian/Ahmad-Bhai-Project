import { writeFile } from "node:fs/promises";
import { photos } from "../src/content/photos.ts";

const LINE_LENGTH = 22;

/** Breaks a label into lines, because SVG text does not wrap. */
function toLines(label: string): string[] {
  const lines = [""];
  for (const word of label.split(" ")) {
    const last = lines.length - 1;
    const longer = `${lines[last]} ${word}`.trim();
    if (longer.length <= LINE_LENGTH) lines[last] = longer;
    else lines.push(word);
  }
  return lines;
}

const escape = (text: string) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;");

for (const { src, alt, width, height, isPlaceholder } of Object.values(photos)) {
  if (!isPlaceholder) continue;
  const size = width / 16;
  const lines = [...toLines(alt), `${width} x ${height}`];
  const top = height / 2 - ((lines.length - 2) * size * 1.3) / 2;
  const text = lines
    .map((line, index) => `<tspan x="50%" y="${top + index * size * 1.3}">${escape(line)}</tspan>`)
    .join("");
  await writeFile(
    new URL(`../public${src}`, import.meta.url),
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="#c9d9dd"/><text text-anchor="middle" font-family="Rubik, Arial, sans-serif" font-size="${size}" fill="#0f2e3a">${text}</text></svg>\n`,
  );
}
