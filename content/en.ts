import type { Dictionary } from "./types";
import { archiveItems } from "./archive";

import luxury1 from "@/assets/images/luxury-1-main.webp";
import luxury1Detail from "@/assets/images/luxury-1-product.webp";
import luxury2 from "@/assets/images/luxury-2-main.webp";
import luxury2Detail from "@/assets/images/luxury-2-product.webp";
import fashion1 from "@/assets/images/fashion-1-main.webp";
import fashion1Detail from "@/assets/images/fashion-1-product.webp";
import fashion2 from "@/assets/images/fashion-2-main.webp";
import fashion2Detail from "@/assets/images/fashion-2-product.webp";
import process1 from "@/assets/images/process-1.webp";
import process2 from "@/assets/images/process-2.webp";
import process3 from "@/assets/images/process-3.webp";
import process4 from "@/assets/images/process-4.webp";

// Todo el texto visible de la web vive aquí.
// Para añadir otro idioma: copiar este archivo como es.ts, traducir los textos y montar app/[lang] (ver CLAUDE.md).

const email = "lucatoraldesign@gmail.com";

export const en: Dictionary = {
  site: {
    name: "Luca Toral",
    url: "https://www.lucatoral.com",
    title: "Luca Toral | 3D Jewelry & Product Designer",
    description:
      "Barcelona-based 3D jewelry and product designer: production-ready CAD, real-time 3D and luxury visualization for brands such as Pandora and Two Jeys.",
    shortDescription: "Production-ready jewelry CAD, real-time 3D and luxury visualization.",
    locale: "en_US",
    email,
    location: "Barcelona, Spain",
    social: {
      linkedin: "https://www.linkedin.com/in/luca-toral-1735951b7/",
      upwork: "https://www.upwork.com/freelancers/~01f4086dd29775cc64",
      // instagram: "https://www.instagram.com/<usuario>/",  ← añadir aquí y aparecerá en Contacto
    },
  },

  nav: {
    links: [
      { label: "Works", href: "/#works" },
      { label: "Services", href: "/#services" },
      { label: "About", href: "/#about" },
      { label: "Archive", href: "/archive" },
    ],
    cta: { label: "Contact", href: "/#contact" },
    menuOpen: "Open menu",
    menuClose: "Close menu",
    home: "Luca Toral — home",
  },

  hero: {
    eyebrow: "3D Jewelry & Product Designer · Barcelona",
    firstName: "Luca",
    lastName: "Toral",
    lead: "Production-ready jewelry CAD, real-time 3D and luxury visualization — from first sketch to cast piece.",
    current: "Senior 3D Designer for Pandora · 3D Lead at Two Jeys",
    primaryCta: { label: "Selected Works", href: "/#works" },
    secondaryCta: { label: "Start a project", href: "/#contact" },
    imageAlt: "Gold eternity ring set with oval and marquise diamonds",
  },

  works: {
    eyebrow: "Portfolio",
    title: "Selected Works",
    touchHintShow: "Tap to see the piece",
    touchHintHide: "Tap to go back",
    groups: [
      {
        title: "Luxury Visualization",
        items: [
          {
            id: "pave-wave",
            title: "Pavé Wave Ring",
            subtitle: "Campaign & packshot render",
            image: luxury1,
            imageAlt: "Gold wave ring with black and white pavé resting on purple velvet",
            detail: luxury1Detail,
            detailAlt: "Studio packshot of the gold pavé wave ring on a white background",
          },
          {
            id: "filigree-cross",
            title: "Filigree Cross Ring",
            subtitle: "Campaign & packshot render",
            image: luxury2,
            imageAlt: "Gold filigree cross ring with baguette diamonds on purple velvet",
            detail: luxury2Detail,
            detailAlt: "Studio packshot of the gold filigree cross ring on a white background",
          },
        ],
      },
      {
        title: "Fashion Oriented",
        items: [
          {
            id: "barcelona-2026",
            title: "Barcelona Concert 2026",
            subtitle: "Ring worn by Bad Bunny · Two Jeys",
            image: fashion1,
            imageAlt: "Bad Bunny performing on stage in Barcelona wearing the ring",
            detail: fashion1Detail,
            detailAlt: "Render of the silver signet ring with star engravings",
            },
          {
            id: "gq-2026",
            title: "GQ Men of the Year 2026",
            subtitle: "Signet ring · Two Jeys × GQ",
            image: fashion2,
            imageAlt: "The GQ Men of the Year ring being presented at the 2026 gala",
            detail: fashion2Detail,
            detailAlt: "Render of the silver GQ signet ring with engraved stars",
          },
        ],
      },
    ],
  },

  archiveTeaser: {
    number: "500+",
    titleTop: "Product",
    titleBottom: "Developments",
    text: "Fashion jewelry, bespoke commissions and luxury product development for brands across Europe.",
    note: `${archiveItems.length} selected pieces`,
    cta: "Explore Archive",
  },

  services: {
    eyebrow: "Services",
    title: "End-to-End Jewelry Development",
    text: "From concept to production-ready execution — creative direction, technical precision and premium visual presentation for one-off handcrafted pieces and scalable collections.",
    availability: "Available for selected freelance collaborations",
    items: [
      {
        number: "01",
        title: "Concept & Design Development",
        text: "Creative ideation and jewelry design for unique handcrafted pieces and scalable collections.",
        image: process1,
        imageAlt: "Technical line drawing of an ornate ring with a large centre stone",
      },
      {
        number: "02",
        title: "CAD & Technical Execution",
        text: "Precision 3D CAD built for real manufacturing: tolerances, settings and production-ready detailing.",
        image: process2,
        imageAlt: "CAD software interface showing a gold halo ring model",
      },
      {
        number: "03",
        title: "Production Support",
        text: "Hands-on collaboration with workshop partners through prototyping, casting and finishing.",
        image: process3,
        imageAlt: "Gold halo ring with an oval diamond on purple velvet",
      },
      {
        number: "04",
        title: "Visualization & Real-time 3D",
        text: "High-end rendering and cinematic presentation for campaigns, plus optimized real-time assets for e-commerce and configurators.",
        image: process4,
        imageAlt: "Studio render of a gold halo ring with an oval diamond",
      },
    ],
  },

  about: {
    eyebrow: "About",
    title: "3D Jewelry Designer",
    paragraphs: [
      "Hi, I’m Luca Toral, a 3D jewelry and product designer specialized in jewelry CAD, rendering, real-time 3D and design for manufacturing.",
      "I currently work as Senior 3D Designer for Pandora, creating real-time 3D assets and production pipelines, and lead the 3D department at Two Jeys in Barcelona, with projects such as the ring Bad Bunny wore at his Barcelona concert and the GQ Men of the Year 2026 ring.",
      "Before that I developed high-end CAD at D’Or Joiers, where Tiffany & Co. was the principal client, and I have collaborated with fashion and luxury brands such as Scuffers, Cold Culture, Misui and Eme Studios.",
      "I studied VR & AR, completed a Master’s Degree in 3D Arts at CEV and specialized in 3D jewelry design at Gravotech. Bench experience in cutting, finishing and polishing keeps every design manufacturable.",
    ],
    portraitAlt: "Portrait of Luca Toral",
  },

  contact: {
    eyebrow: "Contact",
    title: "Every exceptional design begins with an exceptional concept.",
    text: "Tell me about your piece, collection or 3D pipeline.",
    cta: "Start a project",
    ctaSubject: "New project — via lucatoral.com",
    copy: "Copy email",
    copied: "Copied",
    locationLabel: "Location",
    links: [
      { label: "Email", value: email, href: `mailto:${email}` },
      { label: "LinkedIn", value: "in/luca-toral", href: "https://www.linkedin.com/in/luca-toral-1735951b7/", external: true },
      { label: "Upwork", value: "Hire on Upwork", href: "https://www.upwork.com/freelancers/~01f4086dd29775cc64", external: true },
    ],
  },

  footer: {
    rights: "All rights reserved.",
    backToTop: "Back to top",
    cookies: "Cookie settings",
  },

  consent: {
    text: "I use anonymous analytics cookies to understand how this site is used.",
    accept: "Accept",
    decline: "Decline",
  },

  archive: {
    metaTitle: "Archive",
    metaDescription:
      "A selection of jewelry product developments by Luca Toral — fashion jewelry, bespoke commissions and high jewelry for Two Jeys, Gold Dealers, Cold Culture, Scuffers and more.",
    eyebrow: "Luca Toral",
    title: "Archive",
    intro: `${archiveItems.length} selected developments out of 500+, from fashion jewelry to bespoke high jewelry.`,
    all: "All",
    close: "Close",
    previous: "Previous piece",
    next: "Next piece",
    open: "Open",
    items: archiveItems,
  },
};

export const dict = en;
