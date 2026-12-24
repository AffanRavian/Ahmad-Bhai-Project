import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const root = new URL("../", import.meta.url);
const symbol = await readFile(new URL("public/brand/logo-symbol.png", root));
const smallMark = await readFile(new URL("scripts/icons/favicon-16.svg", root));

const symbolAt = (size: number) => sharp(symbol).resize(size, size).png().toBuffer();

/** App icons need a solid tile, because phones show transparency as black. */
async function appIcon(size: number) {
  const inner = await symbolAt(Math.round(size * 0.76));
  return sharp({ create: { width: size, height: size, channels: 4, background: "#ffffff" } })
    .composite([{ input: inner, gravity: "centre" }])
    .png()
    .toBuffer();
}

/** An .ico file is a small directory followed by ordinary PNG files. */
function toIco(images: { size: number; png: Buffer }[]) {
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, png }, index) => {
    const entry = 6 + 16 * index;
    header.writeUInt8(size, entry);
    header.writeUInt8(size, entry + 1);
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(png.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += png.length;
  });
  return Buffer.concat([header, ...images.map(({ png }) => png)]);
}

const favicon = toIco([
  // The symbol's fine lines blur at 16px, so that size alone uses the simplified mark.
  { size: 16, png: await sharp(smallMark, { density: 1200 }).resize(16, 16).png().toBuffer() },
  { size: 32, png: await symbolAt(32) },
  { size: 48, png: await symbolAt(48) },
]);

await writeFile(new URL("src/app/favicon.ico", root), favicon);
await writeFile(new URL("src/app/apple-icon.png", root), await appIcon(180));
await writeFile(new URL("public/icons/icon-192.png", root), await appIcon(192));
await writeFile(new URL("public/icons/icon-512.png", root), await appIcon(512));
