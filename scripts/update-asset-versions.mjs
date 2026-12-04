import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const indexPath = new URL("index.html", root);
let html = await readFile(indexPath, "utf8");
const original = html;

for (const [file, attribute] of [["styles.css", "href"], ["script.js", "src"]]) {
  const content = (await readFile(new URL(file, root), "utf8")).replace(/\r\n/g, "\n");
  const version = createHash("sha256").update(content).digest("hex").slice(0, 12);
  const reference = new RegExp(`${attribute}="${file.replace(".", "\\.")}(?:\\?[^"\\s]*)?"`, "g");
  const matches = [...html.matchAll(reference)];
  if (matches.length !== 1) throw new Error(`Expected exactly one ${file} reference.`);
  html = html.replace(reference, `${attribute}="${file}?v=${version}"`);
  console.log(`${file}?v=${version}`);
}

// Avoid changing the page's modification time if asset content is unchanged.
if (html !== original) await writeFile(indexPath, html);
