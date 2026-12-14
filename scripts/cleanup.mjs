// Limpieza tras la versión en dos idiomas (07-12-2026). Uso: npm run cleanup
// Mueve a _unused/ (ignorado por git, no se publica) los archivos que la web ya no usa. Nada se borra.
import { existsSync } from "node:fs";
import { mkdir, rename, rm } from "node:fs/promises";
import path from "node:path";

const stamp = new Date().toISOString().slice(0, 10);
const items = [
  // Rutas antiguas: ahora viven en app/[lang]/ (inglés en /, español en /es)
  "app/layout.tsx",
  "app/page.tsx",
  "app/visuals",
  "app/archive",
  // Página /visuals retirada (08-12-2026): las direcciones antiguas redirigen a la home desde next.config.ts
  "app/[lang]/visuals",
  // Secciones y componentes retirados
  "components/BrandRail.tsx",
  "components/WorkCard.tsx",
  "components/sections/Works.tsx",
  "components/sections/ArchiveTeaser.tsx",
  "components/sections/Why.tsx",
  "components/sections/Packages.tsx",
  // Modelo 3D sin cifrar (sustituido por public/3d/h/)
  "public/3d/halo",
  "public/images/brands/twojeys.svg",
];

for (const item of items) {
  if (!existsSync(item)) continue;
  const to = path.join("_unused", stamp, item);
  await mkdir(path.dirname(to), { recursive: true });
  if (existsSync(to)) await rm(to, { recursive: true, force: true });
  await rename(item, to);
  console.log(`${item}  →  ${to}`);
}
// La carpeta .next guarda tipos de las rutas antiguas: se regenera sola
await rm(".next", { recursive: true, force: true });
console.log("Listo. Ahora: npm run dev");
