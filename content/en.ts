import type { Dictionary } from "./types";
import { archiveItems } from "./archive";
import conceptDrawing from "@/assets/images/halo-of1-concept.webp";
import campaignRender from "@/assets/images/halo-of3-campaign.webp";
import packshot from "@/assets/images/halo-of4-packshot.webp";
import campaignBlue from "@/assets/images/halo-of3-campaign-blue.webp";
import campaignRose from "@/assets/images/halo-of3-campaign-rose.webp";

// Todo el texto visible de la web (inglés) vive aquí. La versión en español está en es.ts:
// cualquier texto que cambie aquí hay que cambiarlo también allí (TypeScript avisa si falta una clave).

const email = "lucatoraldesign@gmail.com";
const linkedin = "https://www.linkedin.com/in/lucatoral/";

export const en: Dictionary = {
  lang: "en",
  ui: { language: "Language", english: "English", spanish: "Español", skip: "Skip to content" },
  site: {
    name: "Luca Toral",
    url: "https://www.lucatoral.com",
    title: "Freelance Jewelry CAD Designer & 3D Product Developer | Luca Toral",
    description:
      "Production-ready jewelry CAD, brass and silver samples from a Barcelona workshop, and CGI renders, video and real-time 3D from the same file. For brands, manufacturers and studios.",
    shortDescription: "Production-ready jewelry CAD, metal samples and product visuals for brands.",
    locale: "en_US",
    email,
    location: "Barcelona, Spain",
    social: {
      linkedin,
      // instagram: "https://www.instagram.com/<usuario>/",  ← añadir aquí y aparecerá en Contacto y en el JSON-LD
    },
  },

  nav: {
    links: [
      { label: "Services", href: "/#services" },
      { label: "Work", href: "/#work" },
      { label: "Process", href: "/#process" },
      { label: "About", href: "/about" },
    ],
    cta: { label: "Book a call", href: "/#book" },
    menuOpen: "Open menu",
    menuClose: "Close menu",
    home: "Luca Toral, home",
  },

  hero: {
    eyebrow: "Barcelona · Jewellery design",
    title: { line1: "Jewellery design", line2: "& development." },
    text: "Design, 3D development and production support for brands and manufacturers.",
    brand: "LT Design",
    lead: "3D Jewelry CAD & Product Developer",
    leadDetails: [
      "Production-ready CAD · Metal samples in Barcelona · CGI renders & video",
      "Pandora · Two Jeys · D’Or Joiers",
      "500+ products developed",
    ],
    explore: { index: "01", label: "Explore", href: "/#services" },
    viewerNote: "Drag to rotate",
    viewerNoteTouch: "Swipe sideways to rotate",
    viewerZoomIn: "Zoom in",
    viewerZoomOut: "Zoom out",
    viewerAlt: "Yellow gold halo ring with an oval centre diamond, rendered in real time",
  },

  brands: {
    label: "Brands I have worked with",
    items: [
      { name: "Pandora", logo: "/images/brands/pandora.svg", height: 64 },
      { name: "Two Jeys", logo: "/images/brands/twojeys.webp", height: 40 },
      { name: "D'Or Joiers", logo: "/images/brands/dorjoiers.svg", height: 64 },
      { name: "Scuffers", logo: "/images/brands/scuffers.svg", height: 42 },
      { name: "Gold Dealers", logo: "/images/brands/golddealers.webp", height: 54 },
      { name: "Eme Studios", logo: "/images/brands/emestudios.svg", height: 34 },
      { name: "Cas Deia", logo: "/images/brands/casdeia.webp", height: 46 },
      { name: "Misui", logo: "/images/brands/misui.webp", height: 38 },
      { name: "Cold Culture", logo: "/images/brands/coldculture.webp", height: 30 },
    ],
  },

  oneFile: {
    title: "One file, every use",
    nextImage: "Next image",
    text: "The model I build for casting is the same one that becomes your campaign image and your product page. Nothing is rebuilt, so what you sell matches what gets made.",
    stages: [
      {
        title: "Concept",
        text: "Moodboard, references and proportions agreed before modeling starts.",
        image: conceptDrawing,
        imageAlt: "Line drawings of the halo ring: perspective, top, front and side views",
      },
      {
        title: "Production CAD",
        text: "Wall thickness, settings and tolerances checked for your caster.",
        // imagen pendiente: Luca la va a cambiar (9-12-2026)
      },
      {
        title: "Campaign render",
        text: "Lit and styled for launches and social.",
        image: campaignRender,
        imageAlt: "Halo ring in yellow gold on a burgundy silk wave, campaign render",
        gallery: [
          { image: campaignBlue, imageAlt: "Halo ring in yellow gold on navy satin, campaign render" },
          { image: campaignRose, imageAlt: "Halo ring in yellow gold on a rose quartz stone, campaign render" },
        ],
      },
      {
        title: "E-commerce packshot",
        text: "A clean studio image for the product page.",
        image: packshot,
        imageAlt: "Halo ring in yellow gold with an oval diamond on white, e-commerce packshot",
      },
    ],
  },

  services: {
    title: "Services",
    text: "Pick one or combine them. Every project starts with a short brief and a quote.",
    toolsLabel: "Software & equipment",
    hint: "Select a service or a tool to see how they connect.",
    usedIn: "Used in",
    items: [
      {
        key: "design",
        title: "Design and collection development",
        text: "From an idea or a moodboard to a coherent collection that can actually be produced.",
      },
      {
        key: "cad",
        title: "Production CAD",
        text: "Casting-ready models with wall thickness, settings, stone seats and tolerances checked for your workshop or factory.",
      },
      {
        key: "prototyping",
        title: "Prototyping and metal samples",
        text: "Resin prints and brass or silver samples made in my Barcelona workshop, so you approve a real piece, not a render.",
      },
      {
        key: "visuals",
        title: "Visuals for launch",
        text: "Packshots, product video and 3D viewers for your website, made from the production model of the piece.",
      },
    ],
  },

  work: {
    title: "Examples of my work",
    text: "A sample across the services: design, production CAD, samples and visuals. Much of my work can't be shown, so this is only a small part of it.",
    // Orden = orden en la web (doce tarjetas en una sola rejilla). Medios en content/work-media.ts
    projects: [
      { id: "silvercoast", title: "Bad Bunny" },
      { id: "gq", title: "GQ Men of the Year" },
      { id: "gold-dealers", title: "Gold Dealers" },
      { id: "estrella-damm", title: "Estrella Damm" },
      { id: "kid-laroi", title: "The Kid LAROI" },
      { id: "eme-studios", title: "Eme Studios" },
      { id: "misui", title: "Misui" },
      { id: "cas-deia", title: "Cas Deià" },
      { id: "velada", title: "La Velada del Año" },
      { id: "lighters", title: "Lighter cases" },
      { id: "gold-dealers-custom", title: "Gold Dealers Custom" },
      { id: "scuffers", title: "Scuffers" },
    ],
    galleryLabel: "Project gallery",
    next: "Next",
    tapHint: "Tap to explore",
  },

  emerging: {
    tabsLabel: "Offers",
    collection: {
      tab: "Launch your collection",
      eyebrow: "Collection development",
      title: "Launch your collection.",
      text: "From the first idea to production-ready jewellery. I work with emerging and established brands on design, CAD and sample development.",
      note: "Available for individual commissions and full collection projects.",
      capabilities: ["Design and collection development", "Production CAD", "Samples and prototyping", "Production development"],
      cta: "Discuss your project",
      imageAlt: "Gold ring with a twisted band set with black and white stones",
    },
    viewer: {
      tab: "Interactive 3D",
      eyebrow: "Interactive 3D",
      title: "Your jewellery. In 3D.",
      text: "An interactive 3D viewer for jewellery brands, integrated into your existing online store.",
      note: "Provide your own 3D models or have them prepared with me. I'll take care of adapting the viewer and integrating it into your website.",
      send: "Send me one of your 3D files and I'll show you how your piece would look in the viewer.",
      cta: "Send me a 3D model",
      prev: "Previous piece",
      next: "Next piece",
    },
  },

  process: {
    title: "Working together",
    text: "Clear quotes and measured progress, so you always know what comes next.",
    steps: [
      { title: "Brief", text: "Send a sketch, references, an existing file or just the idea. NDA signed on request before you share anything." },
      { title: "Quote in 24 h", text: "A quote per piece or per collection, with timeline and deliverables agreed up front." },
      { title: "Model and review", text: "Progress renders and measurements at each stage, with review rounds until the design is approved." },
      { title: "Delivery", text: "Production files in the format you need, samples or visuals. Full rights to the design are yours." },
    ],
  },

  about: {
    metaTitle: "About Luca Toral, 3D jewelry CAD and product developer",
    metaDescription:
      "Luca Toral, 3D jewelry CAD and product developer in Barcelona. Design, production CAD, metal samples and visuals for brands, manufacturers and creative teams worldwide.",
    back: "Back to home",
    eyebrow: "About",
    name: "Luca Toral",
    role: "3D jewelry CAD and product developer, Barcelona",
    paragraphs: [
      "I develop jewelry from the first idea to a piece that is ready to produce, covering steps that usually get split between several people: design, production CAD, samples and visuals.",
      "I work B2B with brands, manufacturers and creative teams worldwide. I work on Pandora's 3D pipeline as Senior 3D Designer and collaborate with the 3D department at Two Jeys. Before that I developed high-end CAD at D'Or Joiers, where Tiffany & Co. was the principal client.",
    ],
    facts: [
      { value: "500+", label: "products developed" },
      { value: "10+", label: "brands, from high jewelry to fashion" },
    ],
    portraitAlt: "Portrait of Luca Toral",
    strengths: {
      title: "What I bring",
      items: [
        {
          title: "Design and production in one head",
          text: "I have worked at the bench, cutting, finishing and polishing, and I make brass and silver samples in my own workshop. I model knowing what happens at the caster, so pieces come out of casting with minimal rework.",
        },
        {
          title: "From high jewelry to mass production",
          text: "High-end CAD for Tiffany & Co. at D'Or Joiers, and more than 500 products developed for fast-moving fashion brands.",
        },
        {
          title: "One file, every use",
          text: "The same model becomes the production file, the web asset and the campaign visuals. Nothing gets rebuilt, and what you sell matches what you show.",
        },
        {
          title: "Pipelines, not just pieces",
          text: "I build automated workflows in Blender and Python to process large catalogues with consistent quality.",
        },
      ],
    },
    experience: {
      title: "Experience",
      items: [
        { period: "2026 – now", role: "Senior 3D Designer", company: "Pandora", text: "3D pipeline for Pandora's products." },
        {
          period: "2025 – now",
          role: "3D jewelry designer and product developer",
          company: "Two Jeys · freelance",
          text: "Pieces and collections in brass and silver, from design and CAD to renders, with the brand's creative and production teams.",
        },
        {
          period: "2024 – 2025",
          role: "3D jewelry designer",
          company: "D'Or Joiers",
          text: "High-end CAD to luxury manufacturing standards: stone settings, proportions and surface quality. Principal client: Tiffany & Co.",
        },
        {
          period: "2023 – 2026",
          role: "3D designer and product manager",
          company: "Gold Dealers · freelance",
          text: "Custom pieces and collections, made in the brand's Barcelona atelier.",
        },
        {
          period: "2022 – now",
          role: "Jewelry design, CAD and product development",
          company: "Independent",
          text: "Collection design, production CAD, product development and visuals for brands, manufacturers and creative teams.",
        },
        { period: "2020 – 2021", role: "3D asset modeller (internship)", company: "Young Souls Studios", text: "3D assets and props for environments and scenes." },
      ],
    },
    workshop: {
      title: "Workshop and tools",
      text: "My own workshop in Barcelona: resin printing for prototypes, and brass and silver samples made with my jeweller, so you approve a real piece before production.",
      toolsLabel: "Software",
      tools: "3Design, ZBrush, Blender, Python",
    },
    training: {
      title: "Training",
      items: [
        { period: "2023 – 2024", title: "ZBrush Master", school: "Idesigner" },
        { period: "2023", title: "3Design official training, jewelry 3D design", school: "Gravotech" },
        { period: "2021 – 2022", title: "Master in 3D Arts", school: "CEV, School of Communication, Image and Sound" },
        { period: "2019 – 2021", title: "Higher diploma in VR and AR", school: "Sant Marc, Barcelona" },
      ],
    },
    languages: { title: "Languages", text: "English and Spanish. Based in Barcelona, working worldwide." },
    end: {
      title: "Have a project in mind?",
      text: "Tell me what you need and I'll reply personally within 24 hours.",
      cta: { label: "Discuss your project", href: "/#contact" },
      back: "Back to home",
    },
    linkedinCta: "Full profile on LinkedIn",
  },

  faq: {
    title: "Frequently asked questions",
    items: [
      { q: "Do you sign NDAs?", a: "Yes, before you share any design. Full rights to the design are yours." },
      {
        q: "What do I need to send to get a quote?",
        a: "Sketches, reference images, measurements or an existing file, plus your timeline. A rough idea is enough to start the conversation.",
      },
      {
        q: "Which files will I get?",
        a: "Whatever your caster, factory or platform needs: STL, OBJ, 3DM, STEP or GLB for the web, plus high-resolution images for renders.",
      },
      {
        q: "Can you make the pieces?",
        a: "I make resin prototypes and brass or silver samples in my Barcelona workshop. For production runs I prepare the files for your caster or factory.",
      },
      {
        q: "How is a project priced?",
        a: "You get a quote per piece or per collection within 24 hours of the brief. You approve it before work starts.",
      },
      { q: "Do you work with clients outside Spain?", a: "Yes. I work B2B with brands, manufacturers and studios worldwide, in English or Spanish." },
    ],
    moreTitle: "Another question?",
    moreText: "Message me on LinkedIn or by email. I reply personally.",
    moreCta: "Message me on LinkedIn",
  },

  contact: {
    title: "Let's talk about your project",
    text: "Have a project in mind? Let's discuss what you need and how we can work together.",
    booking: {
      title: "Book an introduction call",
      meta: "20 minutes · Online · By appointment",
      button: "Choose a time",
      pending: "Online booking opens soon. In the meantime, send a brief below or write to me directly.",
    },
    brief: {
      title: "Prefer to send details first?",
      text: "Share a few details about your project and I'll get back to you within 24 hours.",
    },
    ndaLabel: "Confidentiality",
    nda: "NDA on request",
    copy: "Copy email",
    copied: "Copied",
    emailLabel: "Email",
    locationLabel: "Location",
    comingSoon: "Coming soon",
    links: [{ label: "LinkedIn", value: "in/lucatoral", href: linkedin, external: true }],
    form: {
      name: "Name",
      email: "Work email",
      brand: "Company / Brand",
      brandHint: "Optional",
      type: "What do you need?",
      choose: "Choose one",
      types: [
        { value: "design", label: "Design and collection development" },
        { value: "cad", label: "Production CAD" },
        { value: "prototyping", label: "Prototyping and metal samples" },
        { value: "visuals", label: "Visuals for launch" },
        { value: "other", label: "Something else" },
      ],
      message: "About the project",
      messageHint: "Pieces, materials, quantities, references or anything else relevant…",
      files: "Link to files",
      filesHint: "Google Drive, WeTransfer, Dropbox…",
      submit: "Send project brief",
      sending: "Sending…",
      sent: "Request sent",
      sentText: "Thanks. I'll get back to you within 24 hours.",
      fallback: "The form isn't available right now. Please write to me directly at",
      errorGeneric: "Check the highlighted fields and try again.",
      privacy: "Your details are only used to reply to this request.",
    },
  },

  footer: {
    tagline: "3D Jewelry CAD & Product Developer · B2B services worldwide",
    links: [
      { label: "Services", href: "/#services" },
      { label: "Process", href: "/#process" },
      { label: "About", href: "/about" },
      { label: "FAQ", href: "/#faq" },
      { label: "Contact", href: "/#contact" },
      { label: "LinkedIn", href: linkedin },
    ],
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
    metaTitle: "Index of work",
    metaDescription:
      "Jewelry product developments by Luca Toral: fashion jewelry, collections, bespoke commissions and visualization for Two Jeys, Cold Culture, Cas Deia, Scuffers, Gold Dealers and more.",
    title: "Index",
    intro: `${archiveItems.length} developments out of 500+, from fashion jewelry to bespoke high jewelry.`,
    all: "All",
    close: "Close",
    previous: "Previous piece",
    next: "Next piece",
    open: "Open",
    endTitle: "Have a piece in mind?",
    endCta: "Start a project",
    items: archiveItems,
  },
};

