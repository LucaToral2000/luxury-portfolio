import type { Metadata } from "next";
import Header from "@/components/motlle/Header";
import Appointment from "@/components/motlle/Appointment";
import Faq from "@/components/motlle/Faq";
import Footer from "@/components/motlle/Footer";
import Hero from "@/components/motlle/Hero";
import Process from "@/components/motlle/Process";
import Projects from "@/components/motlle/Projects";
import Studio from "@/components/motlle/Studio";
import { motlleConfig } from "@/content/motlle/config";
import { getMotlle } from "@/content/motlle";
import { collages } from "@/content/motlle/projects";
import { isLocale, localePath, setLocale } from "@/lib/i18n";

type Params = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params;
  const d = getMotlle(isLocale(lang) ? lang : "en");
  const path = motlleConfig.path;
  return {
    title: { absolute: d.meta.title },
    description: d.meta.description,
    alternates: {
      canonical: localePath(d.lang, path),
      languages: { en: path, es: localePath("es", path), "x-default": path },
    },
    openGraph: { title: d.meta.title, description: d.meta.description, url: localePath(d.lang, path), siteName: "MOTLLE" },
    // Fuera de buscadores hasta que la web esté terminada y aprobada (fase 4)
    robots: { index: false, follow: false },
  };
}

export default async function LaunchPage({ params }: Params) {
  const { lang: raw } = await params;
  const lang = isLocale(raw) ? raw : "en";
  setLocale(lang);
  const base = getMotlle(lang);

  // Sin collages, la sección y su enlace del menú desaparecen y la numeración se recalcula
  const links = collages.length ? base.nav.links : base.nav.links.filter((l) => l.href !== "#projects");
  const d = { ...base, nav: { ...base.nav, links } };
  const index = (href: string) => String(links.findIndex((l) => l.href === href) + 1).padStart(2, "0");

  return (
    <>
      <Header d={d} />
      <main id="main">
        <Hero d={d} />
        <Process index={index("#process")} d={d} />
        <Projects index={index("#projects")} d={d} collages={collages} />
        <Studio index={index("#studio")} d={d} />
        <Faq index={index("#faq")} d={d} />
        <Appointment d={d} />
      </main>
      <Footer d={d} />
    </>
  );
}
