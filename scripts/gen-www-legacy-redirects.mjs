import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = fs.readFileSync(path.join(root, "lib/legacy-wix-redirects.ts"), "utf8");
const entries = [...src.matchAll(/"([^"]+)":\s*"([^"]+)"/g)].filter((m) =>
  m[1].startsWith("/")
);

const redirects = entries.map(([, from, to]) => {
  const destination = to.startsWith("http") ? to : `https://handsplus.de${to}`;
  return {
    source: from,
    has: [{ type: "host", value: "www.handsplus.de" }],
    destination,
    permanent: true,
  };
});

const out = path.join(root, "scripts/_p1-4-www-redirects.json");
fs.writeFileSync(out, JSON.stringify(redirects, null, 2));
console.log(`wrote ${redirects.length} redirects to ${out}`);
