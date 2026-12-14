// Limpieza única de /public tras la reestructuración (octubre 2026).
//  - Los originales que usa la web pasan a _source/ (fuente de `npm run images`).
//  - Todo lo que ya no se usa pasa a _unused/ (ignorado por git, no se publica). Nada se borra.
// Uso: npm run cleanup
import { existsSync } from "node:fs";
import { mkdir, readdir, rename, rm, stat } from "node:fs/promises";
import path from "node:path";

const toSource = {
  "public/images": [
    "hero-ring.png", "logo.png", "profile.png",
    "luxury-1-main.png", "luxury-1-product.png", "luxury-2-main.png", "luxury-2-product.png",
    "fashion-1-main.png", "fashion-1-product.png", "fashion-2-main.png", "fashion-2-product.jpg",
    "process-1.png", "process-2.png", "process-3.png", "process-4.png",
  ],
};
const keepInPublic = new Set(["public/images/grain.png", "public/og-image.jpg", "public/.well-known/security.txt"]);

async function move(from, to) {
  if (!existsSync(from)) return;
  await mkdir(path.dirname(to), { recursive: true });
  if (existsSync(to)) {
    const [a, b] = await Promise.all([stat(from), stat(to)]);
    if (a.size === b.size) return rm(from, { recursive: true });
    to = to.replace(/(\.[^.]+)?$/, `-${Date.now()}$1`);
  }
  await rename(from, to);
  console.log(`${from}  →  ${to}`);
}

// 1. Originales en uso → _source
for (const [dir, files] of Object.entries(toSource)) {
  for (const f of files) await move(path.join(dir, f), path.join("_source/images", f));
}
if (existsSync("public/archive")) {
  for (const f of await readdir("public/archive")) {
    const from = path.join("public/archive", f);
    if (/\.jpe?g$/i.test(f)) await move(from, path.join("_source/archive", f));
    else await move(from, path.join("_unused/archive", f)); // descartes/ y similares
  }
  await rm("public/archive", { recursive: true, force: true });
}

// 2. Lo demás de /public que ya no se usa → _unused
async function sweep(dir) {
  if (!existsSync(dir)) return;
  for (const f of await readdir(dir)) {
    const p = path.join(dir, f).replaceAll("\\", "/");
    if (keepInPublic.has(p)) continue;
    if ((await stat(p)).isDirectory()) await sweep(p);
    else await move(p, path.join("_unused", path.relative("public", p)));
  }
}
await sweep("public");

// 3. Componentes antiguos que ya no se usan
for (const f of ["FadeIn.tsx", "CustomCursor.tsx", "LoadingScreen.tsx"]) {
  await move(path.join("components", f), path.join("_unused/components", f));
}
console.log("Listo. /public solo contiene lo que la web usa.");
