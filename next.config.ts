import path from "node:path";
import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Política de contenido: solo se carga lo propio + Google Analytics (tras aceptar cookies).
// La web es estática, así que se usa la variante sin nonces de la guía de Next
// (node_modules/next/dist/docs/01-app/02-guides/content-security-policy.md).
const csp = [
  "default-src 'self'",
  // 'wasm-unsafe-eval': el visor 3D de la portada descomprime el modelo (meshopt) con WebAssembly. No permite eval de JS.
  `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data: https://*.google-analytics.com https://*.googletagmanager.com https://www.google.com",
  "font-src 'self'",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://www.google.com https://*.g.doubleclick.net",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  // En local no, para poder probar desde el móvil por la wifi (http://192.168.x.x:3000)
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  // Reserva de derechos frente a minería de textos y datos / entrenamiento de IA (art. 4 Directiva UE 2019/790).
  // Ver también public/.well-known/tdmrep.json y app/robots.ts. Google ignora "noai"/"noimageai": no afecta al SEO.
  { key: "TDM-Reservation", value: "1" },
  { key: "X-Robots-Tag", value: "noai, noimageai" },
];

// Archivos del visor 3D: solo los puede usar esta web (ni otras webs, ni buscadores)
const modelHeaders = [
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  { key: "X-Robots-Tag", value: "noindex, nofollow, noai, noimageai" },
  // Vercel pone "*" por defecto en los estáticos: los modelos solo se pueden leer desde la propia web (auditoría 15-12-2026).
  { key: "Access-Control-Allow-Origin", value: "https://www.lucatoral.com" },
  { key: "Vary", value: "Origin" },
];

const nextConfig: NextConfig = {
  // Evita que Next tome como raíz un package-lock.json de una carpeta superior
  turbopack: { root: path.resolve(__dirname) },
  poweredByHeader: false,
  // Sin caché de Turbopack en disco entre arranques de `next dev`: así nunca se sirve una versión
  // vieja de estilos/textos y no hace falta borrar .next (borrarlo choca con el antivirus en Windows).
  experimental: { turbopackFileSystemCacheForDev: false },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
    minimumCacheTTL: 2678400, // 31 días
  },
  async redirects() {
    // El archive se retiró (el archivo de piezas irá a Instagram)
    return [
      { source: "/archive", destination: "/", permanent: true },
      { source: "/es/archive", destination: "/es", permanent: true },
      // /visuals se retiró el 08-12-2026 (no interesa); se queda la fila "Visuals for launch" en Services, sin enlace
      { source: "/visuals", destination: "/", permanent: true },
      { source: "/es/visuals", destination: "/es", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/3d/:path*", headers: modelHeaders },
    ];
  },
};

export default nextConfig;
