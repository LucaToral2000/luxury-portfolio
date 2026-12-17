import type { Metadata } from "next";
import Footer from "@/components/Footer";
import MainEffects from "@/components/MainEffects";
import SiteNav from "@/components/SiteNav";
import About from "@/components/sections/About";
import { getDict, isLocale, localePath, setLocale } from "@/lib/i18n";
import { ogImage } from "@/lib/og";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const l = isLocale(lang) ? lang : "en";
  const { about, site } = getDict(l);
  return {
    title: about.metaTitle,
    description: about.metaDescription,
    alternates: { canonical: localePath(l, "/about"), languages: { en: "/about", es: "/es/about", "x-default": "/about" } },
    // Next sustituye (no mezcla) el openGraph y el twitter del layout: hay que repetir imagen, sitio e idioma aquí.
    openGraph: {
      type: "profile",
      url: localePath(l, "/about"),
      siteName: site.name,
      title: `${about.metaTitle} | ${site.name}`,
      description: about.metaDescription,
      locale: site.locale,
      alternateLocale: l === "es" ? ["en_US"] : ["es_ES"],
      images: [ogImage(l, `${about.metaTitle} | ${site.name}`)],
    },
    twitter: {
      card: "summary_large_image",
      title: `${about.metaTitle} | ${site.name}`,
      description: about.metaDescription,
      images: [ogImage(l, `${about.metaTitle} | ${site.name}`)],
    },
  };
}

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang = isLocale(raw) ? raw : "en";
  setLocale(lang);
  const { site } = getDict(lang);
  // La persona ya está descrita en la home (#person); aquí solo se marca la página como perfil
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${site.url}${localePath(lang, "/about")}`,
    mainEntity: { "@id": `${site.url}/#person` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <MainEffects />
      <SiteNav path="/about" />
      <main id="main" className="relative overflow-x-clip">
        <About />
      </main>
      <Footer />
    </>
  );
}
