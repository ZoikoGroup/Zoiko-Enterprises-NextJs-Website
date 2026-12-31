// On Windows, Next.js 16 exports prefetch files as "__next.page/__PAGE__.txt" while the
// browser asks for "__next.page.__PAGE__.txt". Flatten them. Linux builds are unaffected.
import { existsSync, readdirSync, renameSync, rmdirSync } from "node:fs";
import { join } from "node:path";

function flatten(dir, base, prefix) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const from = join(dir, e.name);
    if (e.isDirectory()) flatten(from, base, `${prefix}.${e.name}`);
    else renameSync(from, join(base, `${prefix}.${e.name}`));
  }
  rmdirSync(dir);
}
function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory() || e.name === "_next") continue;
    if (e.name.startsWith("__next.")) flatten(join(dir, e.name), dir, e.name);
    else walk(join(dir, e.name));
  }
}
if (existsSync("out")) walk("out");
