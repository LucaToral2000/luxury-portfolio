import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";
import About from "@/components/sections/About";
import ArchiveTeaser from "@/components/sections/ArchiveTeaser";
import Contact from "@/components/sections/Contact";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Works from "@/components/sections/Works";
import { dict } from "@/content/en";

const { site, about } = dict;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      url: site.url,
      image: `${site.url}/og-image.jpg`,
      email: `mailto:${site.email}`,
      jobTitle: "3D Jewelry & Product Designer",
      description: about.paragraphs[0],
      address: { "@type": "PostalAddress", addressLocality: "Barcelona", addressCountry: "ES" },
      knowsAbout: ["Jewelry CAD", "3D jewelry design", "Jewelry rendering", "Real-time 3D", "Product development", "Design for manufacturing"],
      sameAs: [site.social.linkedin, site.social.upwork, site.social.instagram].filter(Boolean),
    },
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#service`,
      name: `${site.name} — 3D Jewelry Design`,
      url: site.url,
      image: `${site.url}/og-image.jpg`,
      founder: { "@id": `${site.url}/#person` },
      areaServed: "Worldwide",
      address: { "@type": "PostalAddress", addressLocality: "Barcelona", addressCountry: "ES" },
      serviceType: ["Jewelry CAD", "Jewelry design", "3D visualization", "Real-time 3D assets", "Production support"],
    },
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, inLanguage: "en" },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SiteNav />
      <main id="main" className="relative overflow-x-clip">
        <Hero />
        <Works />
        <ArchiveTeaser />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
