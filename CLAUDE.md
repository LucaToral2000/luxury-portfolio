@AGENTS.md

# lucatoral.com — portfolio de Luca Toral

Portfolio personal de Luca Toral, 3D jewelry & product designer en Barcelona.
Stack: Next.js 16 (App Router, Turbopack) · React 19 · Tailwind v4 · Lenis. Desplegado en Vercel desde
`github.com/LucaToral2000/luxury-portfolio` (rama `main`).
Antes de tocar APIs de Next, lee la guía correspondiente en `node_modules/next/dist/docs/` (ver AGENTS.md).

## Decisiones fijas
- **Estética:** se mantiene (negro, minimalista, tipografía Geist extralight, tracking amplio, grano y glows sutiles,
  animaciones lentas). Se pule, no se rediseña. Ante la duda, más sutil.
- **Idioma:** solo inglés, pero preparada para traducir: todo el texto está en `content/en.ts` + `content/archive.ts`
  (tipados con `Dictionary` en `content/types.ts`). Para añadir español: crear `content/es.ts` y montar `app/[lang]`
  siguiendo `node_modules/next/dist/docs/01-app/02-guides/internationalization.md`.
- **Pandora:** se puede nombrar públicamente.
- **Analytics:** GA4 `G-1F91XGYFZY`, solo tras aceptar el banner de cookies (RGPD). Ver `components/Analytics.tsx`.

## Estructura
- `content/` → todo el texto y los datos (works, services, about, contact, archive). **Editar aquí, no en los componentes.**
- `components/sections/` → secciones de la home (server components).
- `components/` → piezas interactivas (client): Navbar, WorkCard, Reveal, Parallax, CursorGlow, SmoothScroll, MagneticButton, Analytics.
  Los client components **no importan `content/en.ts`**: reciben los textos por props (si no, se mete todo el diccionario en el JS).
- `components/archive/` → galería con filtros por marca + lightbox (teclado, swipe).
- `assets/` → imágenes optimizadas (WebP) importadas de forma estática por `next/image` (AVIF/WebP, blur placeholder, caché inmutable).
- `_source/` → originales. `npm run images` regenera `assets/` desde aquí.
- `public/` → solo `og-image.jpg` (1200×630) y `images/grain.png`.
- Efectos de escritorio (Lenis, cursor glow, parallax, imán) se desactivan en táctil y con `prefers-reduced-motion`.

## Añadir una pieza al archive
1. Copiar la imagen a `_source/archive/038.jpg` y ejecutar `npm run images`.
2. Añadir el `import` y la entrada en `content/archive.ts` (brand, title, description, alt).

## Estado (21-10-2026)
Hecho: refactor completo, imágenes (de ~19 MB a <1 MB en la home), móvil (tap en cards, lightbox, menú a pantalla
completa), SEO (canonical www, sitemap, robots, JSON-LD Person/ProfessionalService, OG nuevo, favicon con el logo),
accesibilidad (alt, aria, foco, contraste), contenido (hero con propuesta de valor, erratas del archive corregidas).
Lighthouse local móvil: Performance ~89 / Accessibility 100 / Best Practices 100 / SEO 100. Escritorio: 100.

Pendiente / ideas:
- [ ] Instagram: añadir la URL en `content/en.ts` → `site.social.instagram` (aparece sola en Contacto y JSON-LD).
- [ ] `fashion-2-main` (GQ) es de 642×513 px: pedir/usar una foto de más resolución.
- [ ] Casos de estudio en `app/work/[slug]` (Bad Bunny, GQ): proceso concepto → CAD/wireframe → render → pieza real.
      Necesita assets de Luca; no inventar contenido.
- [ ] Visor 3D en tiempo real en el hero (GLB, three.js), con carga diferida y póster estático como LCP.
- [ ] Revisar textos nuevos marcados en el commit (títulos de las cards de Luxury y del archive 004).

## Reglas
- No cambiar el estilo visual sin preguntar.
- No inventar clientes, cifras ni proyectos.
- No borrar originales: van a `_source/` o `_unused/` (ignorado por git).
- No hacer push ni desplegar sin confirmación de Luca.
- Antes de dar algo por terminado: `npm run lint` y `npm run build` limpios, y revisión a 390 / 820 / 1440 px.
