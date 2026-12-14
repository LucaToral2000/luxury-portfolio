import type { StaticImageData } from "next/image";
import illustrator from "@/assets/images/tools-color/illustrator.svg";
import photoshop from "@/assets/images/tools-color/photoshop.svg";
import procreate from "@/assets/images/tools-color/procreate.png";
import threeDesign from "@/assets/images/tools-color/3design.png";
import zbrush from "@/assets/images/tools-color/zbrush.svg";
import blender from "@/assets/images/tools-color/blender.svg";
import matrixgold from "@/assets/images/tools-color/matrixgold.png";
import keyshot from "@/assets/images/tools-color/keyshot.png";
import lighttracer from "@/assets/images/tools-color/lighttracer.png";
import afterEffects from "@/assets/images/tools-color/aftereffects.svg";
import anycubic from "@/assets/images/tools-color/anycubic.svg";
import elegoo from "@/assets/images/tools-color/elegoo.svg";

/** Clave de cada servicio (content/*.ts → services.items[].key) */
export type ServiceKey = "design" | "cad" | "prototyping" | "visuals";

/**
 * Herramientas del lateral de Services ("Tool Rail"). No se traduce.
 * Logos oficiales en sus colores de marca (assets/images/tools-color/):
 *   Adobe (Illustrator, Photoshop, After Effects), ZBrush y Blender: SVG de Wikimedia Commons / blender.org;
 *   Procreate y Light Tracer: icono de app de su web; 3Design y KeyShot: símbolo recortado de su logo oficial;
 *   MatrixGold: logotipo de stuller.com; Anycubic y Elegoo: símbolo de Simple Icons con su color oficial.
 * `services`: en qué servicios se usa (Blender aparece una vez y se relaciona con dos).
 * `wide`: logotipo horizontal, ocupa la fila entera. `chip`: necesita un fondo neutro para verse sobre negro.
 */
export type RailTool = {
  id: string;
  name: string;
  logo: StaticImageData;
  services: ServiceKey[];
  wide?: boolean;
  chip?: boolean;
};

export const toolRail: RailTool[] = [
  { id: "illustrator", name: "Adobe Illustrator", logo: illustrator, services: ["design"] },
  { id: "photoshop", name: "Adobe Photoshop", logo: photoshop, services: ["design"] },
  { id: "procreate", name: "Procreate", logo: procreate, services: ["design"] },
  { id: "3design", name: "3Design", logo: threeDesign, services: ["cad"] },
  { id: "zbrush", name: "ZBrush", logo: zbrush, services: ["cad"] },
  { id: "blender", name: "Blender", logo: blender, services: ["cad", "visuals"] },
  { id: "matrixgold", name: "MatrixGold", logo: matrixgold, services: ["cad"], wide: true },
  { id: "keyshot", name: "KeyShot", logo: keyshot, services: ["visuals"], chip: true },
  { id: "lighttracer", name: "Light Tracer", logo: lighttracer, services: ["visuals"] },
  { id: "aftereffects", name: "Adobe After Effects", logo: afterEffects, services: ["visuals"] },
  { id: "anycubic", name: "Anycubic Photon Mono M5", logo: anycubic, services: ["prototyping"] },
  { id: "elegoo", name: "Elegoo Saturn 8K", logo: elegoo, services: ["prototyping"], chip: true },
];
