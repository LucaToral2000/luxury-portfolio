// Optimiza los originales de _source/ y los deja en assets/ (importados de forma estática por next/image).
// Uso: npm run images
import sharp from "sharp";
import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";

const jobs = [
  { from: "_source/images", to: "assets/images", maxSide: 1600, quality: 90 },
  { from: "_source/archive", to: "assets/archive", maxSide: 1800, quality: 86 },
];

for (const job of jobs) {
  await mkdir(job.to, { recursive: true });
  const files = (await readdir(job.from)).filter((f) => /\.(png|jpe?g|webp|avif)$/i.test(f));
  for (const file of files) {
    const out = path.join(job.to, file.replace(/\.[^.]+$/, ".webp"));
    const maxSide = file === "logo.png" ? 480 : job.maxSide;
    const info = await sharp(path.join(job.from, file))
      .rotate()
      .resize({ width: maxSide, height: maxSide, fit: "inside", withoutEnlargement: true })
      .webp({ quality: job.quality, alphaQuality: 95, effort: 6, smartSubsample: true })
      .toFile(out);
    console.log(`${out}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
  }
}
