import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Geist, Geist_Mono } from "next/font/google";
import Analytics from "@/components/Analytics";
import { notFound } from "next/navigation";
import { getMotlle } from "@/content/motlle";
import { getDict, isLocale, locales, setLocale } from "@/lib/i18n";
import "../globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const { site } = getDict(isLocale(lang) ? lang : "en");
  const home = lang === "es" ? "/es" : "/";
  return {
    metadataBase: new URL(site.url),
    title: { default: site.title, template: `%s | ${site.name}` },
    description: site.description,
    applicationName: site.name,
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    alternates: { canonical: home, languages: { en: "/", es: "/es", "x-default": "/" } },
    openGraph: {
      type: "website",
      url: home,
      siteName: site.name,
      title: site.title,
      description: site.shortDescription,
      locale: site.locale,
      alternateLocale: lang === "es" ? ["en_US"] : ["es_ES"],
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: site.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: site.title,
      description: site.shortDescription,
      images: ["/og-image.jpg"],
    },
    robots: { index: true, follow: true },
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ lang: string }> }>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  setLocale(lang);
  const { consent, ui } = getDict(lang);
  return (
    <html lang={lang} className={`${geistSans.variable} ${geistMono.variable} ${cormorant.variable} antialiased`}>
      <body id="top" className="min-h-full bg-black text-white">
        <noscript>
          <style>{`.reveal,.stagger>*,.step-dot,.step-body{opacity:1!important;transform:none!important}.split-word>span,.reveal-media .media-zoom,.step-link,.step-link-v,.draw-line::before{transform:none!important}.reveal-media{clip-path:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-black"
        >
          {ui.skip}
        </a>
        {children}
        <Analytics
          text={consent.text}
          accept={consent.accept}
          decline={consent.decline}
          launchText={getMotlle(lang).ui.consent}
        />
      </body>
    </html>
  );
}
