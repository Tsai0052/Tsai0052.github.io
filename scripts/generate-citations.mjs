import { mkdir, readFile, writeFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const source = (await readFile(new URL("assets/publications.bib", root), "utf8")).replace(/\r\n/g, "\n");
const entries = new Map(source.trim().split(/\n(?=@)/).map((entry) => {
  const key = entry.match(/^@\w+\{([^,]+),/)?.[1];
  if (!key) throw new Error("Citation is missing its BibTeX key.");
  return [key, entry.trim()];
}));
const pages = [
  ["at-vla", "AT-VLA", "li2026vla"],
  ["sg2dex", "SG2Dex", "cai2026sg2dex"],
  ["imagine2act", "Imagine2Act", "heng2026imagine2act"],
];
const escapeHtml = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

await mkdir(new URL("citations/", root), { recursive: true });
for (const [slug, title, key] of pages) {
  const citation = entries.get(key);
  if (!citation) throw new Error(`Missing citation: ${key}`);
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="dark">
  <meta name="theme-color" content="#000000">
  <title>${title} — BibTeX</title>
  <style>
    :root { color-scheme: dark; background: #000; color: #eee; }
    body { margin: 16px; }
    pre { margin: 0; font: 14px/1.6 ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  </style>
</head>
<body>
<pre>${escapeHtml(citation)}</pre>
</body>
</html>
`;
  const path = new URL(`citations/${slug}.html`, root);
  const existing = await readFile(path, "utf8").catch((error) => {
    if (error.code !== "ENOENT") throw error;
    return "";
  });
  if (existing.replace(/\r\n/g, "\n") !== html) await writeFile(path, html);
  console.log(`citations/${slug}.html`);
}
