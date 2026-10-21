import type { Metadata } from "next";
import ArchiveGallery from "@/components/archive/ArchiveGallery";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";
import { dict } from "@/content/en";

const { archive } = dict;

export const metadata: Metadata = {
  title: archive.metaTitle,
  description: archive.metaDescription,
  alternates: { canonical: "/archive" },
  openGraph: {
    url: "/archive",
    title: `${archive.metaTitle} | ${dict.site.name}`,
    description: archive.metaDescription,
  },
};

export default function ArchivePage() {
  return (
    <>
      <SiteNav />
      <main id="main" className="relative mx-auto min-h-screen max-w-[1600px] px-5 pb-28 pt-32 sm:px-8 md:px-10 md:pt-40">
        <header className="mb-14 flex animate-fade-in flex-col items-center text-center md:mb-20">
          <p className="mb-5 text-xs uppercase tracking-[0.45em] text-neutral-400">{archive.eyebrow}</p>
          <h1 className="text-[clamp(3.5rem,14vw,6rem)] font-extralight tracking-tight">{archive.title}</h1>
          <p className="mt-6 max-w-xl leading-relaxed text-neutral-400 md:mt-8">{archive.intro}</p>
        </header>

        <ArchiveGallery archive={archive} />
      </main>
      <Footer />
    </>
  );
}
