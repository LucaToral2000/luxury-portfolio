@AGENTS.md

# lucatoral.com — portfolio de Luca Toral

Portfolio personal de Luca Toral, 3D jewelry & product designer en Barcelona.
Stack: Next.js 16 (App Router, Turbopack) · React 19 · Tailwind v4 · Lenis. Desplegado en Vercel desde
`github.com/LucaToral2000/luxury-portfolio` (rama `main`).
Antes de tocar APIs de Next, lee la guía correspondiente en `node_modules/next/dist/docs/` (ver AGENTS.md).

## Decisiones fijas
- **Estética:** se mantiene (negro, minimalista, tipografía Geist extralight, tracking amplio, grano y glows sutiles,
  animaciones lentas). Se pule, no se rediseña. Ante la duda, más sutil.
- **Idioma:** inglés en `/` y español en `/es` (07-12-2026), con selector de banderas en la barra. Textos en
  `content/en.ts` y `content/es.ts` (mismo tipo `Dictionary`: TypeScript avisa si falta algo). Rutas en `app/[lang]/`;
  `proxy.ts` reescribe `/…` → `/en/…` y redirige `/en/…` → `/…`. Las secciones leen el idioma con `getDict()` de
  `lib/i18n.ts` (la página lo fija con `setLocale`). Cualquier texto nuevo va en los dos archivos.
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
- `public/` → miniaturas de enlaces `og-2026-12b-en.jpg` / `og-2026-12b-es.jpg` (1200×630, anillo halo sobre seda azul;
  rutas en `lib/og.ts`; al cambiarlas, nombre nuevo porque LinkedIn/WhatsApp cachean por URL; script en
  `Claude outputs/og/`) e `images/grain.png`. `og-image.jpg` y `og-2026-12-*.jpg` ya no se usan (se pueden borrar).
- Efectos de escritorio (Lenis, cursor glow, parallax, imán) se desactivan en táctil y con `prefers-reduced-motion`.

## Añadir una pieza al archive
1. Copiar la imagen a `_source/archive/038.jpg` y ejecutar `npm run images`.
2. Añadir el `import` y la entrada en `content/archive.ts` (brand, title, description, alt).

## Estado (07-12-2026, v3): web orientada a vender servicios B2B
Orden de la home: Hero (nombre + titular exacto de LinkedIn; en revisión, ver propuesta del 07-12-2026, a la derecha hueco del visor 3D) → BrandMarquee (fila quieta: Two Jeys,
Pandora y D'Or Joiers a la vista; el resto al deslizar o con flechas, `components/BrandRail.tsx`) → Services (4 filas; "Visuals for launch" enlaza a /visuals) → OneFile → Work ("Examples of my work":
muestra, no "lo mejor"; sin enlace al archive) → Emerging → About (B2B, retrato pequeño, botón LinkedIn con logo)
→ Process ("Working together": 4 pasos en línea con círculos numerados; solo "Quote in 24 h", sin más plazos) → Contact
→ FAQ (con salida a LinkedIn) → Footer ("B2B services worldwide").
- Visor 3D en la portada (07-12-2026, v8 validada): `components/viewer/halo-viewer.js` (copia de
  `3D/prototipo/scripts/viewer.js` con assets por parámetro, sin zoom de rueda, táctil = solo autorrotación,
  ResizeObserver y `dispose()`), `components/viewer/HeroViewer.tsx` (carga tras `load` + momento libre y cerca
  de pantalla; sin WebGL2, ahorro de datos o reduced-motion se queda el póster). Assets cifrados en `public/3d/h/`
  (ver Seguridad). Póster/LCP: `assets/images/hero-viewer.webp` (render del propio visor
  convergido en la cámara hero; original en `_source/images/hero-viewer.png`). three 0.181.0 y three-mesh-bvh 0.9.1
  van en el bundle (chunk aparte ~0,9 MB, solo se pide al arrancar el visor). CSP: `'wasm-unsafe-eval'` por el
  decodificador meshopt. Para actualizar el visor: copiar los cambios de P/SET del prototipo y los assets nuevos.
- Animaciones (07-12-2026): `SplitText` (títulos palabra a palabra), `Media` (cortina en imágenes, parallax
  solo escritorio), `ScrollFx` (un único bucle de scroll: parallax, scrub de OneFile, contadores). OneFile en
  escritorio es una secuencia fija con scroll (el "momento wow"); en móvil, lista. Estilos al final de globals.css.
- Eliminados de la web (07-12-2026): "Why brands work with me" y "Ways to work together" (paquetes). `Why.tsx` y
  `Packages.tsx` están vacíos y se pueden borrar.
- /visuals (07-12-2026): página aparte para renders, vídeo y visor 3D (menú propio, textos en `content/en.ts` → `visuals`).
  Textos provisionales: el detalle del servicio se define en el chat "Servicios nuevos" del proyecto.
- Archive retirado (07-12-2026): `/archive` hace redirección permanente a la home; el archivo de piezas será Instagram.
  `components/archive/` y `content/archive.ts` se conservan (Work usa sus datos).
- Imágenes: retiradas a propósito de Services, OneFile, Work y Emerging hasta definir la estructura; se ven huecos
  `components/ImagePlaceholder.tsx`. Para poner una: `image`/`imageAlt` en content/en.ts (services.items, oneFile.stages).
- Derechos: Luca cede todos los derechos del diseño. Formatos: los que pida el cliente.
- APARCADO a propósito (se trabaja aparte): sección Work (pasará a colecciones/marcas con collage por marca) y texto de OneFile.
- Logos del banner (30-11-2026): sacados de las webs oficiales de cada marca, en public/images/brands/ (se pintan en blanco con
  CSS). `height` por logo para igualar peso visual. Two Jeys y Gold Dealers los pasó Luca (convertidos a PNG transparente).
  `public/images/brands/twojeys.svg` ya no se usa (se puede borrar).
- Presupuesto en 24 h (lo pide Luca). Imágenes de Services son provisionales.
- Upwork eliminado. LinkedIn: https://www.linkedin.com/in/lucatoral/
- Formulario: `app/actions/contact.ts` (server action). Envía con Resend si existe `RESEND_API_KEY` en Vercel;
  sin clave muestra el email como alternativa. Opcionales: `CONTACT_TO`, `CONTACT_FROM` (dominio verificado en Resend).
  Protección: validación en servidor, campo trampa, tiempo mínimo, límite por IP en memoria.
- Eventos GA4 (solo con consentimiento): atributo `data-track` (listener en Analytics.tsx), `copy_email`, `generate_lead`.
- Reveal más corto y temprano (20 px, 0,8 s). Next 16.4.6.
- Archivos obsoletos que se pueden borrar: `components/sections/Works.tsx`, `components/WorkCard.tsx`,
  `components/sections/ArchiveTeaser.tsx` (vacíos).

Pendiente / ideas:
- [ ] Crear cuenta en Resend y añadir `RESEND_API_KEY` (+ `CONTACT_TO`) en Vercel para activar el formulario.
- [ ] Foto real de resina/muestra en metal para añadir el paso "Metal sample" a OneFile.
- [ ] Casos de estudio en `app/work/[slug]` y páginas de servicio indexables (ver auditoría en Claude Docs).
- [ ] Instagram: añadir la URL en `content/en.ts` → `site.social.instagram`.
- [ ] Probar el visor en móviles reales (iPhone y Android de gama media) y medir Lighthouse móvil.
- [ ] Efecto del final de la página (por decidir).
- [ ] Revisar textos que comprometen al cliente: FAQ (NDA, formatos, precios).

## Protección frente a IA y copia (07-12-2026)
- `proxy.ts`: 403 a agentes de IA (GPTBot, ChatGPT-User, ClaudeBot, PerplexityBot…), navegadores sin cabeza y
  herramientas de extracción (curl, python-requests…). Googlebot, Bingbot y las vistas previas de LinkedIn/WhatsApp/X
  sí entran. `/3d/*` solo se sirve al visor de la propia web (abrir la URL o pedirlo desde otra web → 404).
- `app/robots.ts`: mismas IA en Disallow. Cabeceras `TDM-Reservation: 1` y `X-Robots-Tag: noai, noimageai` +
  `public/.well-known/tdmrep.json` (reserva de derechos frente a minería de datos, art. 4 Directiva UE 2019/790).
- Modelo 3D cifrado: originales en `_source/3d/halo/` (fuera de git); `npm run protect-3d` genera `public/3d/h/*.bin`
  y la clave troceada `components/viewer/k.ts`. Repetirlo cada vez que cambie el modelo.
- Límite honesto: lo que se ve en un navegador se puede capturar (pantalla, herramientas de GPU) y un agente que
  use un Chrome real no se distingue de una persona. Esto frena la descarga directa y el rastreo automático.
- Pendiente de Luca: repo de GitHub en privado; Vercel → Firewall → Bot Management → AI Bots: Deny (y Bot
  Protection en "Challenge" si hay abuso).

## Seguridad (23-10-2026)
- Web estática: sin base de datos, login, formularios ni API keys. No hay secretos en el historial de git (revisado).
- Cabeceras en `next.config.ts`: CSP (solo propio + Google Analytics), HSTS, X-Frame-Options/frame-ancestors,
  nosniff, Referrer-Policy, Permissions-Policy, COOP. Si se añade un servicio externo (vídeo, formulario, 3D desde CDN),
  hay que añadir su dominio a la CSP o el navegador lo bloqueará.
- Dependencias: Next 16.4.6 y sharp 0.35.5 (parchean varias CVE críticas). `npm audit --omit=dev` = 0.
  Dependabot (`.github/dependabot.yml`) avisa cada semana.
- `public/.well-known/security.txt` apunta a /#contact (caduca 2027-10-23: renovar).
- El email **nunca va en claro en el HTML** (anti-spam): se codifica en servidor con `lib/email.ts` y se monta en el navegador con
  `components/EmailLink.tsx`. No pasar `site.email` sin codificar a componentes ni a JSON-LD.
- Si algún día se añade un formulario o API: validar en servidor, rate limiting y protección anti-bots (Vercel Firewall / BotID).

## Reglas
- No cambiar el estilo visual sin preguntar.
- No inventar clientes, cifras ni proyectos.
- No borrar originales: van a `_source/` o `_unused/` (ignorado por git).
- No hacer push ni desplegar sin confirmación de Luca.
- Antes de dar algo por terminado: `npm run lint` y `npm run build` limpios, y revisión a 390 / 820 / 1440 px.
