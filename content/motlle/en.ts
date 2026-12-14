import type { MotlleDictionary } from "./types";

export const en: MotlleDictionary = {
  lang: "en",
  meta: {
    title: "MOTLLE — Jewellery Development Studio, Barcelona",
    description:
      "Jewellery product development for brands and designers: creative direction, design, production CAD, physical prototypes, samples and production follow-up. Barcelona, working internationally.",
  },
  ui: {
    skip: "Skip to content",
    language: "Language",
    english: "English",
    spanish: "Español",
    menuOpen: "Menu",
    menuClose: "Close",
    mainNav: "Main",
    imagePending: "Photograph pending",
    consent: "MOTLLE uses anonymous analytics cookies to understand how this site is used.",
  },
  brand: {
    name: "MOTLLE",
    descriptor: "Jewellery Development Studio",
    location: "Barcelona, Spain",
  },
  nav: {
    links: [
      { label: "Process", href: "#process" },
      { label: "Projects", href: "#projects" },
      { label: "Studio", href: "#studio" },
      { label: "FAQ", href: "#faq" },
    ],
    cta: "Book an appointment",
  },
  hero: {
    eyebrow: "Barcelona · Jewellery development",
    title: "Jewellery product development for brands and designers.",
    lead: "Work directly with professionals from the jewellery industry.",
    text: "MOTLLE supports projects through creative direction, jewellery design, technical development, physical prototypes, samples and production follow-up.",
    cta: "Book an appointment",
    location: "Barcelona · Working internationally",
    caption: "Fig. 01 — Prototypes and metal samples",
  },
  process: {
    label: "Process",
    title: "How we work.",
    intro: "Projects can start at different stages. MOTLLE defines the scope and supports the development according to the needs of each collection.",
    stages: [
      {
        title: "Creative direction",
        text: "Research, trend references, moodboards, collection concepts, materials and gemstone selection.",
      },
      {
        title: "Design & technical development",
        text: "Jewellery design, sketches, technical drawings, product specifications and production CAD.",
        image: "procTech",
        caption: "Production CAD",
      },
      {
        title: "Prototyping & sampling",
        text: "Resin printing, physical prototypes, metal samples and material validation.",
        image: "procWorkshop",
        caption: "Finishing a metal sample",
      },
      {
        title: "Production support",
        text: "Casting and manufacturing preparation, technical revisions, sample approval and production follow-up.",
      },
    ],
  },
  projects: {
    label: "Projects",
    title: "Projects.",
    intro: "A selection of jewellery projects developed with brands and creative teams.",
  },
  studio: {
    label: "Studio",
    title: "Industry experience.",
    lead: "MOTLLE is run by professionals who work in the jewellery industry.",
    paragraphs: [
      "The team combines creative direction, technical development and practical knowledge of jewellery manufacturing.",
      "Projects are developed directly with the studio, with specialist jewellers and production partners involved whenever required.",
    ],
    proofs: [
      { text: "Experience with international and independent jewellery brands.", approved: false },
      { text: "More than 500 products developed.", approved: false },
      { text: "Workshop-based prototyping and physical sampling in Barcelona.", approved: false },
    ],
  },
  faq: {
    label: "FAQ",
    title: "Questions.",
    items: [
      {
        q: "Do I need to have a finished design?",
        a: "Not at all. You can start with an idea, a sketch, a moodboard or an existing concept.",
      },
      {
        q: "Can you develop an entire collection?",
        a: "Yes. MOTLLE can support the development of individual pieces or complete collections, depending on the project scope.",
      },
      {
        q: "Can you create physical prototypes and samples?",
        a: "Yes. Depending on the design and requirements, the process can include resin prototypes and physical samples made to the client's specifications.",
      },
      {
        q: "What materials do you work with?",
        a: "Projects can involve precious and non-precious metals, including silver, gold, brass and other suitable alloys. Materials are selected according to the product requirements and budget.",
      },
      {
        q: "Do you work with clients outside Barcelona?",
        a: "Yes. MOTLLE is based in Barcelona and works with clients internationally.",
      },
    ],
  },
  appointment: {
    label: "Appointment",
    title: "Discuss a project.",
    question: "Have an idea, an existing design or a collection in development?",
    text: "Book an appointment to discuss the project, understand the requirements and define the next steps.",
    cta: "Book an appointment",
    emailLead: "Or write to",
    emailSubject: "MOTLLE — Appointment request",
  },
  footer: {
    cookies: "Cookie settings",
    backToTop: "Back to top",
    contact: "Contact",
  },
  alt: {
    "STUDIO-WORKSHOP-01": "Jeweller's bench with tools and work in progress in the Barcelona workshop.",
    "HERO-PRODUCT-01": "Jewellery pieces in metal next to their resin prototypes on a workbench.",
    "PROC-TECH-01": "Production CAD of a jewellery piece with dimensions.",
    "PROC-WORKSHOP-01": "A jeweller finishing a cast metal sample at the bench.",
  },
};
