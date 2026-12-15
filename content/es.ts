import type { Dictionary } from "./types";
import { archiveItems } from "./archive";
import conceptDrawing from "@/assets/images/halo-of1-concept.webp";
import campaignRender from "@/assets/images/halo-of3-campaign.webp";
import packshot from "@/assets/images/halo-of4-packshot.webp";
import campaignBlue from "@/assets/images/halo-of3-campaign-blue.webp";
import campaignRose from "@/assets/images/halo-of3-campaign-rose.webp";

// Versión en español de la web (se sirve en /es). Misma estructura que en.ts: si cambias un texto allí,
// cámbialo también aquí. Las rutas internas llevan el prefijo /es.

const email = "lucatoraldesign@gmail.com";
const linkedin = "https://www.linkedin.com/in/lucatoral/";

export const es: Dictionary = {
  lang: "es",
  ui: { language: "Idioma", english: "English", spanish: "Español", skip: "Ir al contenido" },
  site: {
    name: "Luca Toral",
    url: "https://www.lucatoral.com",
    title: "Diseñador CAD de joyería y desarrollador de producto 3D freelance | Luca Toral",
    description:
      "CAD de joyería listo para producción, muestras en latón y plata desde un taller en Barcelona, y renders, vídeo y 3D en tiempo real a partir del mismo archivo. Para marcas, fabricantes y estudios.",
    shortDescription: "CAD de joyería para producción, muestras en metal y visuales de producto para marcas.",
    locale: "es_ES",
    email,
    location: "Barcelona, España",
    social: {
      linkedin,
    },
  },

  nav: {
    links: [
      { label: "Servicios", href: "/es#services" },
      { label: "Trabajos", href: "/es#work" },
      { label: "Proceso", href: "/es#process" },
      { label: "Sobre mí", href: "/es/about" },
    ],
    cta: { label: "Reserva una llamada", href: "/es#book" },
    menuOpen: "Abrir menú",
    menuClose: "Cerrar menú",
    home: "Luca Toral, inicio",
  },

  hero: {
    eyebrow: "Barcelona · Diseño de joyería",
    title: { line1: "Diseño de joyería", line2: "y desarrollo." },
    text: "Diseño, desarrollo 3D y apoyo a la producción para marcas y fabricantes.",
    brand: "LT Design",
    lead: "CAD 3D de joyería y desarrollo de producto",
    leadDetails: [
      "CAD para producción · Muestras en metal en Barcelona · Renders y vídeo CGI",
      "Pandora · Two Jeys · D’Or Joiers",
      "Más de 500 productos",
    ],
    explore: { index: "01", label: "Explorar", href: "/es#services" },
    viewerNote: "Arrastra para girar",
    viewerNoteTouch: "Desliza de lado para girar",
    viewerZoomIn: "Acercar",
    viewerZoomOut: "Alejar",
    viewerAlt: "Anillo halo de oro amarillo con un diamante oval central, renderizado en tiempo real",
  },

  brands: {
    label: "Marcas con las que he trabajado",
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
    title: "Un archivo, todos los usos",
    nextImage: "Siguiente imagen",
    text: "El modelo que preparo para fundición es el mismo que se convierte en tu imagen de campaña y en tu ficha de producto. No se rehace nada, así que lo que vendes es exactamente lo que se fabrica.",
    stages: [
      {
        title: "Concepto",
        text: "Moodboard, referencias y proporciones acordadas antes de empezar a modelar.",
        image: conceptDrawing,
        imageAlt: "Dibujos de línea del anillo halo: perspectiva, vista superior, frontal y lateral",
      },
      {
        title: "CAD de producción",
        text: "Grosores, engastes y tolerancias revisados para tu fundición.",
        // imagen pendiente: Luca la va a cambiar (9-12-2026)
      },
      {
        title: "Render de campaña",
        text: "Iluminado y ambientado para lanzamientos y redes.",
        image: campaignRender,
        imageAlt: "Anillo halo de oro amarillo sobre una ola de seda burdeos, render de campaña",
        gallery: [
          { image: campaignBlue, imageAlt: "Anillo halo de oro amarillo sobre satén azul marino, render de campaña" },
          { image: campaignRose, imageAlt: "Anillo halo de oro amarillo sobre una piedra de cuarzo rosa, render de campaña" },
        ],
      },
      {
        title: "Packshot para e-commerce",
        text: "Una imagen limpia de estudio para la ficha de producto.",
        image: packshot,
        imageAlt: "Anillo halo de oro amarillo con diamante oval sobre blanco, packshot para e-commerce",
      },
    ],
  },

  services: {
    title: "Servicios",
    text: "Elige uno o combínalos. Cada proyecto empieza con un brief corto y un presupuesto.",
    toolsLabel: "Software y equipos",
    hint: "Elige un servicio o una herramienta para ver cómo se relacionan.",
    usedIn: "Se usa en",
    items: [
      {
        key: "design",
        title: "Diseño y desarrollo de colecciones",
        text: "De una idea o moodboard a una colección coherente que pueda producirse.",
      },
      {
        key: "cad",
        title: "CAD de producción",
        text: "Modelos listos para fundición, con espesores, engastes, asientos para piedras y tolerancias revisados para tu taller o fábrica.",
      },
      {
        key: "prototyping",
        title: "Prototipos y muestras en metal",
        text: "Impresiones en resina y muestras de latón o plata realizadas en mi taller de Barcelona, para que puedas aprobar una pieza real y no solo un render.",
      },
      {
        key: "visuals",
        title: "Visuales para el lanzamiento",
        text: "Packshots, vídeos de producto y visores 3D para tu web, creados a partir del modelo de producción de la pieza.",
      },
    ],
  },

  work: {
    title: "Ejemplos de mi trabajo",
    text: "Una muestra de los distintos servicios: diseño, CAD de producción, muestras y visuales. Gran parte de mi trabajo no se puede enseñar, así que esto es solo una pequeña parte.",
    // Orden = orden en la web (doce tarjetas en una sola rejilla). Medios en content/work-media.ts
    projects: [
      { id: "silvercoast", title: "Bad Bunny" },
      { id: "gq", title: "GQ Hombres del Año" },
      { id: "gold-dealers", title: "Gold Dealers" },
      { id: "estrella-damm", title: "Estrella Damm" },
      { id: "kid-laroi", title: "The Kid LAROI" },
      { id: "eme-studios", title: "Eme Studios" },
      { id: "misui", title: "Misui" },
      { id: "cas-deia", title: "Cas Deià" },
      { id: "velada", title: "La Velada del Año" },
      { id: "lighters", title: "Fundas de mechero" },
      { id: "gold-dealers-custom", title: "Gold Dealers Custom" },
      { id: "scuffers", title: "Scuffers" },
    ],
    galleryLabel: "Galería del proyecto",
    next: "Siguiente",
    tapHint: "Toca para ver más",
  },

  emerging: {
    tabsLabel: "Ofertas",
    collection: {
      tab: "Lanza tu colección",
      eyebrow: "Desarrollo de colecciones",
      title: "Lanza tu colección.",
      text: "De la primera idea a joyería lista para producir. Trabajo con marcas emergentes y consolidadas en diseño, CAD y desarrollo de muestras.",
      note: "Disponible para encargos individuales y proyectos de colección completa.",
      capabilities: ["Diseño y desarrollo de colecciones", "CAD de producción", "Muestras y prototipos", "Desarrollo de producción"],
      cta: "Cuéntame tu proyecto",
      imageAlt: "Anillo de oro con banda torneada y piedras negras y blancas",
    },
    viewer: {
      tab: "3D interactivo",
      eyebrow: "3D interactivo",
      title: "Tu joyería. En 3D.",
      text: "Un visor 3D interactivo para marcas de joyería, integrado en tu tienda online.",
      note: "Aporta tus propios modelos 3D o prepáralos conmigo. Yo me encargo de adaptar el visor e integrarlo en tu web.",
      send: "Envíame uno de tus archivos 3D y te enseño cómo se vería tu pieza en el visor.",
      cta: "Envíame un modelo 3D",
      prev: "Pieza anterior",
      next: "Pieza siguiente",
    },
  },

  process: {
    title: "Cómo trabajamos",
    text: "Presupuestos claros y avances medibles, para que siempre sepas qué viene después.",
    steps: [
      { title: "Brief", text: "Envía un boceto, referencias, un archivo existente o simplemente la idea. Firmamos un NDA si lo solicitas antes de que compartas cualquier material." },
      { title: "Presupuesto en 24 h", text: "Presupuesto por pieza o por colección, con plazos y entregables acordados desde el inicio." },
      { title: "Modelado y revisión", text: "Renders de avance y medidas en cada etapa, con rondas de revisión hasta aprobar el diseño." },
      { title: "Entrega", text: "Archivos de producción en el formato que necesites, muestras o visuales. Los derechos íntegros del diseño son tuyos." },
    ],
  },

  about: {
    metaTitle: "Sobre Luca Toral, CAD de joyería y desarrollo de producto 3D",
    metaDescription:
      "Luca Toral, desarrollador 3D de joyería y producto en Barcelona. Diseño, CAD de producción, muestras en metal y visuales para marcas, fabricantes y equipos creativos de todo el mundo.",
    back: "Volver al inicio",
    eyebrow: "Sobre mí",
    name: "Luca Toral",
    role: "CAD de joyería y desarrollo de producto 3D, Barcelona",
    paragraphs: [
      "Desarrollo joyería desde la primera idea hasta una pieza lista para producir, cubriendo pasos que normalmente se reparten entre varias personas: diseño, CAD de producción, muestras y visuales.",
      "Trabajo B2B con marcas, fabricantes y equipos creativos de todo el mundo. Trabajo en el pipeline 3D de Pandora como Senior 3D Designer y colaboro con el departamento 3D de Two Jeys. Antes desarrollé CAD de alta joyería en D'Or Joiers, cuyo cliente principal era Tiffany & Co.",
    ],
    facts: [
      { value: "500+", label: "productos desarrollados" },
      { value: "10+", label: "marcas, de alta joyería a moda" },
    ],
    portraitAlt: "Retrato de Luca Toral",
    strengths: {
      title: "Lo que aporto",
      items: [
        {
          title: "Diseño y producción en la misma cabeza",
          text: "He trabajado en el banco, cortando, acabando y puliendo, y hago muestras en latón y plata en mi propio taller. Modelo sabiendo qué pasa en la fundición, así que las piezas salen con el mínimo repaso.",
        },
        {
          title: "De la alta joyería a la producción en masa",
          text: "CAD de alta joyería para Tiffany & Co. en D'Or Joiers, y más de 500 productos desarrollados para marcas de moda de ritmo rápido.",
        },
        {
          title: "Un archivo para todo",
          text: "El mismo modelo se convierte en el archivo de producción, el recurso para la web y los visuales de campaña. No se rehace nada, y lo que vendes coincide con lo que enseñas.",
        },
        {
          title: "Procesos, no solo piezas",
          text: "Creo flujos automatizados con Blender y Python para procesar catálogos grandes con una calidad constante.",
        },
      ],
    },
    experience: {
      title: "Experiencia",
      items: [
        { period: "2026 – hoy", role: "Senior 3D Designer", company: "Pandora", text: "Pipeline 3D de los productos de Pandora." },
        {
          period: "2025 – hoy",
          role: "Diseñador de joyería 3D y desarrollo de producto",
          company: "Two Jeys · freelance",
          text: "Piezas y colecciones en latón y plata, del diseño y el CAD a los renders, con los equipos creativo y de producción de la marca.",
        },
        {
          period: "2024 – 2025",
          role: "Diseñador de joyería 3D",
          company: "D'Or Joiers",
          text: "CAD de alta joyería con estándares de fabricación de lujo: engastes, proporciones y calidad de superficie. Cliente principal: Tiffany & Co.",
        },
        {
          period: "2023 – 2026",
          role: "Diseñador 3D y product manager",
          company: "Gold Dealers · freelance",
          text: "Piezas a medida y colecciones, hechas en el taller de la marca en Barcelona.",
        },
        {
          period: "2022 – hoy",
          role: "Diseño de joyería, CAD y desarrollo de producto",
          company: "Independiente",
          text: "Diseño de colecciones, CAD de producción, desarrollo de producto y visuales para marcas, fabricantes y equipos creativos.",
        },
        { period: "2020 – 2021", role: "Modelador de assets 3D (prácticas)", company: "Young Souls Studios", text: "Assets y props 3D para entornos y escenas." },
      ],
    },
    workshop: {
      title: "Taller y herramientas",
      text: "Taller propio en Barcelona: impresión en resina para prototipos y muestras en latón y plata hechas con mi joyero, para que apruebes una pieza real antes de producir.",
      toolsLabel: "Software",
      tools: "3Design, ZBrush, Blender, Python",
    },
    training: {
      title: "Formación",
      items: [
        { period: "2023 – 2024", title: "ZBrush Master", school: "Idesigner" },
        { period: "2023", title: "Formación oficial de 3Design, diseño 3D de joyería", school: "Gravotech" },
        { period: "2021 – 2022", title: "Máster en Artes 3D", school: "CEV, Escuela Superior de Comunicación, Imagen y Sonido" },
        { period: "2019 – 2021", title: "CFGS de realidad virtual y aumentada", school: "Sant Marc, Barcelona" },
      ],
    },
    languages: { title: "Idiomas", text: "Inglés y español. Desde Barcelona, para todo el mundo." },
    end: {
      title: "¿Tienes un proyecto en mente?",
      text: "Cuéntame qué necesitas y te respondo yo directamente en menos de 24 horas.",
      cta: { label: "Cuéntame tu proyecto", href: "/es#contact" },
      back: "Volver al inicio",
    },
    linkedinCta: "Perfil completo en LinkedIn",
  },

  faq: {
    title: "Preguntas frecuentes",
    items: [
      { q: "¿Firmas NDA?", a: "Sí, antes de que compartas ningún diseño. Todos los derechos del diseño son tuyos." },
      {
        q: "¿Qué tengo que mandar para pedir presupuesto?",
        a: "Bocetos, imágenes de referencia, medidas o un archivo existente, y tus plazos. Con una idea aproximada basta para empezar a hablar.",
      },
      {
        q: "¿Qué archivos recibo?",
        a: "Los que necesite tu fundición, fábrica o plataforma: STL, OBJ, 3DM, STEP o GLB para la web, además de imágenes en alta resolución si hay renders.",
      },
      {
        q: "¿Puedes fabricar las piezas?",
        a: "Hago prototipos en resina y muestras en latón o plata en mi taller de Barcelona. Para producciones preparo los archivos para tu fundición o fábrica.",
      },
      {
        q: "¿Cómo se presupuesta un proyecto?",
        a: "Recibes un presupuesto por pieza o por colección en menos de 24 horas desde el brief. Lo apruebas antes de empezar.",
      },
      { q: "¿Trabajas con clientes de fuera de España?", a: "Sí. Trabajo con marcas, fabricantes y estudios de todo el mundo, en inglés o en español." },
    ],
    moreTitle: "¿Otra pregunta?",
    moreText: "Escríbeme por LinkedIn o por email. Te respondo yo directamente.",
    moreCta: "Escríbeme por LinkedIn",
  },

  contact: {
    title: "Hablemos de tu proyecto",
    text: "¿Tienes un proyecto en mente? Hablemos de lo que necesitas y de cómo podemos trabajar juntos.",
    booking: {
      title: "Reserva una llamada de presentación",
      meta: "20 minutos · Online · Con cita previa",
      button: "Elige un horario",
      pending: "La reserva online estará disponible muy pronto. Mientras tanto, envíame un brief aquí abajo o escríbeme directamente.",
    },
    brief: {
      title: "¿Prefieres enviar los detalles primero?",
      text: "Cuéntame algunos detalles de tu proyecto y te responderé en menos de 24 horas.",
    },
    ndaLabel: "Confidencialidad",
    nda: "NDA si lo necesitas",
    copy: "Copiar email",
    copied: "Copiado",
    emailLabel: "Email",
    locationLabel: "Ubicación",
    comingSoon: "Próximamente",
    links: [{ label: "LinkedIn", value: "in/lucatoral", href: linkedin, external: true }],
    form: {
      name: "Nombre",
      email: "Email de trabajo",
      brand: "Empresa / Marca",
      brandHint: "Opcional",
      type: "¿Qué necesitas?",
      choose: "Elige una opción",
      types: [
        { value: "design", label: "Diseño y desarrollo de colecciones" },
        { value: "cad", label: "CAD de producción" },
        { value: "prototyping", label: "Prototipos y muestras en metal" },
        { value: "visuals", label: "Visuales para el lanzamiento" },
        { value: "other", label: "Otra cosa" },
      ],
      message: "Sobre el proyecto",
      messageHint: "Piezas, materiales, cantidades, referencias o cualquier otra cosa relevante…",
      files: "Enlace a archivos",
      filesHint: "Google Drive, WeTransfer, Dropbox…",
      submit: "Enviar brief del proyecto",
      sending: "Enviando…",
      sent: "Solicitud enviada",
      sentText: "Gracias. Te responderé en menos de 24 horas.",
      fallback: "El formulario no está disponible ahora mismo. Escríbeme directamente a",
      errorGeneric: "Revisa los campos marcados e inténtalo de nuevo.",
      privacy: "Tus datos solo se usan para responder a esta solicitud.",
    },
  },

  footer: {
    tagline: "Desarrollador 3D de joyería y producto · Servicios B2B en todo el mundo",
    links: [
      { label: "Servicios", href: "/es#services" },
      { label: "Proceso", href: "/es#process" },
      { label: "Sobre mí", href: "/es/about" },
      { label: "Preguntas", href: "/es#faq" },
      { label: "Contacto", href: "/es#contact" },
      { label: "LinkedIn", href: linkedin },
    ],
    rights: "Todos los derechos reservados.",
    backToTop: "Volver arriba",
    cookies: "Ajustes de cookies",
  },

  consent: {
    text: "Uso cookies de analítica anónimas para entender cómo se usa esta web.",
    accept: "Aceptar",
    decline: "Rechazar",
  },

  archive: {
    metaTitle: "Índice de trabajos",
    metaDescription:
      "Desarrollos de joyería de Luca Toral: bisutería, colecciones, encargos a medida y visualización para Two Jeys, Cold Culture, Cas Deia, Scuffers, Gold Dealers y más.",
    title: "Índice",
    intro: `${archiveItems.length} desarrollos de más de 500, de bisutería a alta joyería a medida.`,
    all: "Todos",
    close: "Cerrar",
    previous: "Pieza anterior",
    next: "Pieza siguiente",
    open: "Abrir",
    endTitle: "¿Tienes una pieza en mente?",
    endCta: "Empezar un proyecto",
    items: archiveItems,
  },
};
