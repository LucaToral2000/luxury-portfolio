import { NextResponse, type NextRequest } from "next/server";

// Agentes de IA y herramientas de extracción: reciben 403 en cualquier página o archivo.
// Los buscadores (Googlebot, Bingbot) y las vistas previas de enlaces (LinkedIn, WhatsApp, X, Facebook)
// siguen entrando: no aparecen aquí. Lista alineada con app/robots.ts.
const BLOCKED_UA = new RegExp(
  [
    "GPTBot", "ChatGPT-User", "OAI-SearchBot", "ClaudeBot", "Claude-User", "Claude-SearchBot", "Claude-Web",
    "anthropic-ai", "GoogleOther", "Google-CloudVertexBot", "PerplexityBot", "Perplexity-User", "CCBot",
    "Bytespider", "Amazonbot", "meta-externalagent", "meta-externalfetcher", "FacebookBot", "cohere-ai",
    "cohere-training-data-crawler", "MistralAI-User", "DuckAssistBot", "YouBot", "Diffbot", "AI2Bot", "Ai2Bot",
    "Timpibot", "ImagesiftBot", "omgili", "PanguBot", "Kangaroo Bot", "img2dataset", "Firecrawl", "Crawl4AI",
    "Scrapy", "HeadlessChrome", "PhantomJS", "python-requests", "python-httpx", "aiohttp", "Go-http-client",
    "node-fetch", "axios", "undici", "curl", "Wget", "libwww-perl", "Java/", "okhttp", "HTTrack",
  ].join("|"),
  "i",
);

export function proxy(request: NextRequest) {
  const ua = request.headers.get("user-agent") ?? "";
  const { pathname } = request.nextUrl;

  // robots.txt y security.txt siempre accesibles (así los bots leen que no pueden pasar)
  if (pathname === "/robots.txt" || pathname.startsWith("/.well-known/")) return NextResponse.next();

  if (!ua || BLOCKED_UA.test(ua)) {
    return new NextResponse("Forbidden", { status: 403, headers: { "Cache-Control": "no-store" } });
  }

  // Modelo 3D: solo lo puede pedir el visor de esta web. Abrir la URL directamente o pedirlo desde otra web → 404.
  if (pathname.startsWith("/3d/")) {
    const site = request.headers.get("sec-fetch-site");
    const dest = request.headers.get("sec-fetch-dest");
    const mode = request.headers.get("sec-fetch-mode");
    if (dest === "document" || mode === "navigate" || (site && site !== "same-origin")) {
      return new NextResponse("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
    }
  }

  // Idiomas: inglés sin prefijo (/ , /visuals) y español con /es. Internamente todo vive en app/[lang].
  const isPage = !/\.[a-z0-9]+$/i.test(pathname) && !pathname.startsWith("/_next");
  if (isPage) {
    if (pathname === "/en" || pathname.startsWith("/en/")) {
      const url = request.nextUrl.clone();
      url.pathname = pathname.slice(3) || "/";
      return NextResponse.redirect(url, 308);
    }
    if (!(pathname === "/es" || pathname.startsWith("/es/"))) {
      const url = request.nextUrl.clone();
      url.pathname = `/en${pathname === "/" ? "" : pathname}`;
      return NextResponse.rewrite(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  // Todo salvo los archivos internos de Next (JS/CSS ya compilados) y las imágenes optimizadas
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
