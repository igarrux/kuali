// Run only after checking that the public product page belongs to Kuali.
import { readFileSync, writeFileSync } from "node:fs";

const id = process.argv[2]?.trim().toUpperCase();
if (!/^[A-Z0-9]{12}$/.test(id || "")) throw Error("Expected the 12-character Microsoft Store product ID");
const url = `https://apps.microsoft.com/detail/${id}`;
const files = new Map();
for (const prefix of ["", "es/"]) {
  const label = prefix ? "Instalar en Windows ↗" : "Install on Windows ↗";
  const button = (classes) => `<a class="${classes}" data-store-link href="${url}">${label}</a>`;
  const home = `website/${prefix}index.html`;
  const guide = `website/${prefix}guides/index.html`;
  const html = readFileSync(home, "utf8");
  const instructions = readFileSync(guide, "utf8");
  if (html.match(/data-store-link/g)?.length !== 2 || !instructions.includes("data-store-pending")) {
    throw Error(`Unexpected Store link state in ${home}`);
  }
  files.set(home, html.replace(/<a class="([^"]+)" data-store-link href="[^"]+">[^<]+<\/a>/g,
    (_, classes) => button(classes)));
  files.set(guide, instructions.replace(/<p data-store-pending>[^<]+<\/p>/,
    `<p>${button("button button-primary")}</p>`));
}
for (const [file, content] of files) writeFileSync(file, content);
