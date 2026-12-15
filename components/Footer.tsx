import { getDict } from "@/lib/i18n";
import CookieSettingsButton from "@/components/CookieSettingsButton";

export default function Footer() {
  const { footer, site } = getDict();

  return (
    <footer className="relative z-10 border-t border-white/10 px-5 py-12 text-sm text-neutral-400 sm:px-8 md:px-20">
      <div className="mx-auto grid max-w-[1500px] gap-8 md:grid-cols-2 md:items-end">
        <div>
          <p className="mb-1 text-base text-white">{site.name}</p>
          <p>{footer.tagline}</p>
        </div>
        {/* Enlaces con área táctil mínima de 24 px (WCAG 2.2, auditoría 15-12-2026); gap-y-1 compensa el alto extra. */}
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-1 md:justify-end">
          {footer.links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex min-h-6 items-center transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <p className="text-xs">
          © {new Date().getFullYear()} {site.name}. {footer.rights}
        </p>
        <div className="flex items-center gap-6 text-xs md:justify-end">
          <CookieSettingsButton label={footer.cookies} />
          <a href="#top" className="inline-flex min-h-6 items-center transition-colors hover:text-white">
            {footer.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
