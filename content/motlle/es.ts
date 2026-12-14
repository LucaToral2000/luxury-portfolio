import type { MotlleDictionary } from "./types";

export const es: MotlleDictionary = {
  lang: "es",
  meta: {
    title: "MOTLLE — Estudio de desarrollo de joyería, Barcelona",
    description:
      "Desarrollo de joyería para marcas y diseñadores: dirección creativa, diseño, CAD de producción, prototipos, muestras físicas y seguimiento de producción. Barcelona, trabajamos internacionalmente.",
  },
  ui: {
    skip: "Saltar al contenido",
    language: "Idioma",
    english: "English",
    spanish: "Español",
    menuOpen: "Menú",
    menuClose: "Cerrar",
    mainNav: "Principal",
    imagePending: "Fotografía pendiente",
    consent: "MOTLLE usa cookies de analítica anónimas para entender cómo se usa esta web.",
  },
  brand: {
    name: "MOTLLE",
    descriptor: "Estudio de desarrollo de joyería",
    location: "Barcelona, España",
  },
  nav: {
    links: [
      { label: "Proceso", href: "#process" },
      { label: "Proyectos", href: "#projects" },
      { label: "Estudio", href: "#studio" },
      { label: "FAQ", href: "#faq" },
    ],
    cta: "Reservar una cita",
  },
  hero: {
    eyebrow: "Barcelona · Desarrollo de joyería",
    title: "Desarrollo de joyería para marcas y diseñadores.",
    lead: "Trabaja directamente con profesionales del sector de la joyería.",
    text: "MOTLLE acompaña proyectos de dirección creativa, diseño de joyas, desarrollo técnico, prototipos, muestras físicas y seguimiento de producción.",
    cta: "Reservar una cita",
    location: "Barcelona · Trabajamos internacionalmente",
    caption: "Fig. 01 — Prototipos y muestras en metal",
  },
  process: {
    label: "Proceso",
    title: "Cómo trabajamos.",
    intro: "Cada proyecto empieza en un punto diferente. MOTLLE define el alcance y acompaña el desarrollo según las necesidades de cada colección.",
    stages: [
      {
        title: "Dirección creativa",
        text: "Investigación, tendencias, moodboards, concepto de colección y selección de materiales y piedras.",
      },
      {
        title: "Diseño y desarrollo técnico",
        text: "Diseño de joyas, bocetos, dibujos técnicos, fichas de producto y CAD de producción.",
        image: "procTech",
        caption: "CAD de producción",
      },
      {
        title: "Prototipado y muestras",
        text: "Impresión en resina, prototipos físicos, muestras metálicas y validación de materiales.",
        image: "procWorkshop",
        caption: "Acabado de una muestra en metal",
      },
      {
        title: "Soporte a producción",
        text: "Preparación para fundición y fabricación, revisiones técnicas, validación de muestras y seguimiento de producción.",
      },
    ],
  },
  projects: {
    label: "Proyectos",
    title: "Proyectos.",
    intro: "Una selección de proyectos de joyería desarrollados junto a marcas y equipos creativos.",
  },
  studio: {
    label: "Estudio",
    title: "Experiencia en el sector.",
    lead: "MOTLLE está formado por profesionales que trabajan en el sector de la joyería.",
    paragraphs: [
      "El equipo combina dirección creativa, desarrollo técnico y conocimiento práctico de fabricación de joyería.",
      "Los proyectos se desarrollan directamente con el estudio, incorporando joyeros especialistas y colaboradores de producción cuando es necesario.",
    ],
    proofs: [
      { text: "Experiencia con marcas internacionales y emergentes.", approved: false },
      { text: "Más de 500 productos desarrollados.", approved: false },
      { text: "Prototipado y muestras físicas en taller en Barcelona.", approved: false },
    ],
  },
  faq: {
    label: "FAQ",
    title: "Preguntas frecuentes.",
    items: [
      {
        q: "¿Necesito tener el diseño terminado?",
        a: "No. Puedes empezar con una idea, un boceto, un moodboard o un concepto que ya tengas desarrollado.",
      },
      {
        q: "¿Podéis desarrollar una colección completa?",
        a: "Sí. MOTLLE puede acompañar el desarrollo de piezas individuales o colecciones completas, según las necesidades del proyecto.",
      },
      {
        q: "¿Podéis hacer prototipos y muestras físicas?",
        a: "Sí. Según el diseño y las necesidades, podemos desarrollar prototipos en resina y muestras físicas a medida de lo que pida el cliente.",
      },
      {
        q: "¿Con qué materiales trabajáis?",
        a: "Trabajamos con metales preciosos y no preciosos, incluyendo plata, oro, latón y otras aleaciones adecuadas. Los materiales se seleccionan según las necesidades del producto y el presupuesto.",
      },
      {
        q: "¿Trabajáis con clientes fuera de Barcelona?",
        a: "Sí. MOTLLE tiene su sede en Barcelona y trabaja con clientes internacionales.",
      },
    ],
  },
  appointment: {
    label: "Cita",
    title: "Hablemos de tu proyecto.",
    question: "¿Tienes una idea, un diseño existente o una colección en desarrollo?",
    text: "Reserva una cita para hablar del proyecto, entender las necesidades y definir los siguientes pasos.",
    cta: "Reservar una cita",
    emailLead: "O escribe a",
    emailSubject: "MOTLLE — Solicitud de cita",
  },
  footer: {
    cookies: "Ajustes de cookies",
    backToTop: "Volver arriba",
    contact: "Contacto",
  },
  alt: {
    "STUDIO-WORKSHOP-01": "Banco de joyero con herramientas y piezas en proceso en el taller de Barcelona.",
    "HERO-PRODUCT-01": "Joyas en metal junto a sus prototipos en resina sobre el banco de trabajo.",
    "PROC-TECH-01": "CAD de producción de una joya con cotas.",
    "PROC-WORKSHOP-01": "Un joyero dando el acabado a una muestra fundida en el banco.",
  },
};
