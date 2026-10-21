import { dict } from "@/content/en";
import CookieSettingsButton from "@/components/CookieSettingsButton";

export default function Footer() {
  const { footer, site } = dict;

  return (
    <footer className="relative z-10 border-t border-white/10 px-5 py-10 text-xs tracking-wide text-neutral-400 sm:px-8 md:px-20">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}. {footer.rights}
        </p>
        <div className="flex items-center gap-6">
          <CookieSettingsButton label={footer.cookies} />
          <a href="#top" className="transition-colors hover:text-white">
            {footer.backToTop} ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
