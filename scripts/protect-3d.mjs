// Cifra los archivos del visor 3D antes de publicarlos (npm run protect-3d).
// Entrada: _source/3d/<pieza>/ (originales, fuera de git). Salida: public/3d/<carpeta>/*.bin + components/viewer/k.ts.
// Todas las piezas comparten clave (la portada y el visor de ofertas usan la misma k.ts). Por defecto se reutiliza la
// clave que ya hay en k.ts y solo se cifran las piezas nuevas (`--all` las rehace todas); `--new-key` genera otra
// clave y lo cifra todo.
// No es seguridad absoluta (la clave viaja en el JS del visor), pero evita que el .glb se descargue y se abra
// tal cual desde la pestaña Red, desde un enlace directo o por un bot/IA que rastree la web.
import { randomBytes } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

// [origen, salida, nombre del .glb]. El suelo horneado (f.png) y el HDRI van sin cifrar: se copian a mano.
const SETS = [
  ["_source/3d/halo", "public/3d/h", "anillo-halo.glb"],          // portada + pieza 1 de ofertas
  // Retiradas de public el 15-12-2026 (sección de ofertas oculta; estaban publicadas sin usarse). Al reactivar la
  // sección, volver a activar estas dos líneas con una versión web degradada del modelo, no la de producción.
  // ["_source/3d/entrelazado", "public/3d/p2", "anillo.glb"],    // ofertas, pieza 2
  // ["_source/3d/trespiedras", "public/3d/p3", "anillo.glb"],    // ofertas, pieza 3
];
const fileList = (glb) => [
  [glb, "a.bin"],
  ["piedras.json", "b.bin"],
  ["placement.json", "c.bin"],
];

const K_FILE = "components/viewer/k.ts";
const newKey = process.argv.includes("--new-key") || !existsSync(K_FILE);
const all = newKey || process.argv.includes("--all");   // sin --all solo se cifran las piezas que aún no están en public/
let seed;
if (!newKey) {
  const p = JSON.parse(readFileSync(K_FILE, "utf8").match(/const p = (\[[^\]]+\])/)[1]);
  seed = Uint32Array.from([0, 1, 2, 3], (i) => (p[i * 2] ^ p[i * 2 + 1]) >>> 0);
  console.log("clave: la de k.ts");
} else {
  seed = new Uint32Array(randomBytes(16).buffer.slice(0));
  for (let i = 0; i < 4; i++) if (seed[i] === 0) seed[i] = 0x9e3779b9;
  console.log("clave: nueva");
}

function keystream(s, nonce, words) {
  let [a, b, c, d] = [s[0] ^ nonce, s[1], s[2] ^ Math.imul(nonce, 0x85ebca6b), s[3]];
  const out = new Uint32Array(words);
  for (let i = 0; i < 8; i++) { const t = a ^ (a << 11); a = b; b = c; c = d; d = (d ^ (d >>> 19) ^ t ^ (t >>> 8)) >>> 0; }
  for (let i = 0; i < words; i++) {
    const t = a ^ (a << 11); a = b; b = c; c = d; d = (d ^ (d >>> 19) ^ t ^ (t >>> 8)) >>> 0;
    out[i] = d;
  }
  return out;
}

for (const [SRC, OUT, glb] of SETS) {
if (!all && existsSync(`${OUT}/a.bin`)) { console.log(`${OUT}: ya cifrada (usa --all para rehacerla)`); continue; }
mkdirSync(OUT, { recursive: true });
fileList(glb).forEach(([src, out], idx) => {
  const data = readFileSync(`${SRC}/${src}`);
  const words = Math.ceil(data.length / 4);
  const buf = new Uint8Array(12 + words * 4);
  const view = new DataView(buf.buffer);
  buf.set([0x4c, 0x54, 0x33, 0x44], 0); // "LT3D"
  const nonce = randomBytes(4).readUInt32LE(0);
  view.setUint32(4, data.length, true);
  view.setUint32(8, nonce, true);
  buf.set(data, 12);
  const body = new Uint32Array(buf.buffer, 12, words);
  const ks = keystream(seed, (nonce ^ idx) >>> 0, words);
  for (let i = 0; i < words; i++) body[i] ^= ks[i];
  writeFileSync(`${OUT}/${out}`, buf);
  console.log(`${SRC}/${src} -> ${OUT}/${out} (${buf.length} B)`);
});
}

if (newKey) {
// La clave se guarda troceada y mezclada para que no aparezca como una cadena reconocible en el JS.
const mask = new Uint32Array(randomBytes(16).buffer.slice(0));
const parts = Array.from(seed, (v, i) => [(v ^ mask[i]) >>> 0, mask[i]]);
writeFileSync(
  "components/viewer/k.ts",
  `// Generado por scripts/protect-3d.mjs. No editar a mano.\nconst p = ${JSON.stringify(parts.flat())};\nexport const k = () => Uint32Array.from([0, 1, 2, 3], (i) => (p[i * 2] ^ p[i * 2 + 1]) >>> 0);\n`,
);
console.log("components/viewer/k.ts actualizado");
}
