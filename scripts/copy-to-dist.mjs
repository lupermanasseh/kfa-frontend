// Copies the deployable site into dist/. Everything at the project root is
// included by default (new pages, assets, robots.txt, etc.), except the
// entries listed in EXCLUDE. From src/, only the compiled CSS is copied.
import { cpSync, mkdirSync, readdirSync, rmSync } from "node:fs";

const EXCLUDE = new Set([
  "node_modules",
  "dist",
  "scripts",
  "src",
  "package.json",
  "package-lock.json",
  "README.md",
]);

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist/src", { recursive: true });

for (const entry of readdirSync(".")) {
  if (EXCLUDE.has(entry) || entry.startsWith(".")) continue;
  cpSync(entry, `dist/${entry}`, { recursive: true });
}
cpSync("src/output.css", "dist/src/output.css");

console.log("Site copied to dist/");
