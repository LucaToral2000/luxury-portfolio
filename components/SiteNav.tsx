import Navbar from "@/components/Navbar";
import type { Dictionary } from "@/content/types";
import { encodeEmail } from "@/lib/email";
import { getDict, localePath, locales } from "@/lib/i18n";

/** Barra superior. `path` = la página actual sin idioma ("/", "/visuals"), para que las banderas lleven a la misma página. */
export default function SiteNav({ path, nav }: { path: string; nav?: Dictionary["nav"] }) {
  const d = getDict();
  const languages = {
    label: d.ui.language,
    current: d.lang,
    items: locales.map((code) => ({
      code,
      href: localePath(code, path),
      label: code === "en" ? d.ui.english : d.ui.spanish,
    })),
  };
  return (
    <Navbar
      nav={nav ?? d.nav}
      homeHref={localePath(d.lang, "/")}
      languages={languages}
      emailCode={encodeEmail(d.site.email)}
    />
  );
}
