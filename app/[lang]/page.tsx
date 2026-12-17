import Footer from "@/components/Footer";
import MainEffects from "@/components/MainEffects";
import SiteNav from "@/components/SiteNav";
import Contact from "@/components/sections/Contact";
import Emerging from "@/components/sections/Emerging";
import Faq from "@/components/sections/Faq";
import BrandMarquee from "@/components/sections/BrandMarquee";
import Hero from "@/components/sections/Hero";
import OneFile from "@/components/sections/OneFile";
import Process from "@/components/sections/Process";
import Services from "@/components/sections/Services";
import Work from "@/components/sections/Work";
import type { Locale } from "@/content/types";
import { getDict, isLocale, setLocale } from "@/lib/i18n";
import { ogImagePath } from "@/lib/og";

// Sección de ofertas ("Launch your collection" / "Interactive 3D"): desactivada el 14-12-2026, Luca la rehace aparte.
// El componente y sus textos siguen en el proyecto; para volver a mostrarla, poner true.
const SHOW_OFFERS = false;

function buildJsonLd(lang: Locale) {
  const { site, services } = getDict(lang);
  return {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      url: site.url,
      image: `${site.url}${ogImagePath(lang)}`,
      jobTitle: "3D Jewelry CAD & Product Developer",
      description: site.description,
      address: { "@type": "PostalAddress", addressLocality: "Barcelona", addressCountry: "ES" },
      knowsAbout: ["Jewelry CAD", "3D jewelry design", "Jewelry prototyping", "Jewelry rendering", "Real-time 3D", "Design for manufacturing"],
      sameAs: [site.social.linkedin, site.social.instagram].filter(Boolean),
    },
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#service`,
      name: `${site.name}, 3D jewelry development`,
      url: site.url,
      image: `${site.url}${ogImagePath(lang)}`,
      description: site.description,
      founder: { "@id": `${site.url}/#person` },
      areaServed: "Worldwide",
      address: { "@type": "PostalAddress", addressLocality: "Barcelona", addressCountry: "ES" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: services.items.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, description: s.text },
        })),
      },
    },
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, inLanguage: ["en", "es"] },
  ],
  };
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang = isLocale(raw) ? raw : "en";
  setLocale(lang);
  const jsonLd = buildJsonLd(lang);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <MainEffects />
      <SiteNav path="/" />
      <main id="main" className="relative overflow-x-clip">
        <Hero />
        <Services />
        <Work />
        <BrandMarquee />
        <OneFile />
        {SHOW_OFFERS && <Emerging />}
        <Process />
        <Contact />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
