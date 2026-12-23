import type { HomeContent } from "./types";

export const es: HomeContent = {
  locale: "es",
  meta: {
    title: "levelUp — Reclutamiento tech para la era de la IA",
    description:
      "Reclutamiento tech con reclutadores al frente y potenciado con IA. Ingenieros senior que ya construyen con IA. Pagás cuando empiezan.",
  },
  emblemAlt: "Emblema de levelUp",
  bookCta: "Agendá una llamada",
  nav: {
    how: "Cómo funciona",
    roles: "Roles",
    pricing: "Precios",
    about: "Nosotros",
    more: "Más servicios",
    blog: "Blog",
  },
  hero: {
    eyebrow: "Reclutamiento tech para la era de la IA",
    title: "Ingenieros para la era de la IA.",
    titleAccent: "Pagás cuando empiezan.",
    lead: "Reclutadores al frente, potenciados con IA. Encontramos ingenieros senior que ya construyen con IA, en una red de 50.000 que armamos durante 15 años.",
    rolesCta: "Ver los roles que cubrimos →",
    imageAlt: "Emblema de visor de levelUp en placas violetas con brillo cian",
    stats: [
      { value: "15 años", label: "reclutando talento tech" },
      { value: "50.000", label: "ingenieros en nuestra red" },
      { value: "$0", label: "por adelantado" },
    ],
  },
  clients: { label: "Algunos de nuestros clientes" },
  roles: {
    eyebrow: "Roles que cubrimos",
    title: "Ingenieros senior que entregan, no solo que pasan entrevistas.",
    cta: "Contratar este rol →",
    items: [
      { title: "Ingenieros de IA y ML", text: "Apps con LLMs, RAG, evals, MLOps." },
      {
        title: "Forward Deployed Engineers",
        text: "Ingenieros que construyen junto a tus clientes.",
      },
      {
        title: "Ingenieros de datos",
        text: "Pipelines, warehouses y plataformas de analítica.",
      },
      { title: "Producto y full-stack", text: "Product engineers, frontend y backend." },
    ],
  },
  how: {
    eyebrow: "Cómo funciona",
    title: "Del kickoff al primer día, en tres pasos.",
    steps: [
      {
        title: "Búsqueda",
        text: "Definimos el rol con vos y buscamos en nuestra red de 50.000 ingenieros y en el mercado.",
        image: "/img/step-search.webp",
        imageAlt: "Emblema de radar",
      },
      {
        title: "Evaluación",
        text: "Entrevistas con reclutadores y evaluación técnica. Recibís una terna con el match skill por skill en [X días].",
        image: "/img/step-vetting.webp",
        imageAlt: "Emblema de escudo con tilde",
      },
      {
        title: "Contratación",
        text: "Entrevistás y elegís. Te ayudamos a cerrar la oferta. Pagás cuando empieza.",
        image: "/img/step-hire.webp",
        imageAlt: "Emblema de credencial de acceso",
      },
    ],
  },
  pricing: {
    eyebrow: "Precios",
    title: "Pagás cuando empieza.",
    text: "Sin retainer ni pago por adelantado. Si no cubrimos el puesto, no pagás.",
    items: [
      { value: "$0", text: "para empezar una búsqueda" },
      { value: "1", text: "único pago, cuando la persona empieza" },
      { value: "90", text: "días de garantía: si renuncia, reemplazo gratis" },
    ],
  },
  about: {
    photoAlt: "Mariano Obligado en el escenario, dando una charla sobre IA",
    eyebrow: "Nosotros",
    title: "Un reclutador que armó equipos de talento desde cero.",
    paragraphs: [
      "levelUp está liderada por Mariano Obligado. Lleva 15 años reclutando talento tech y armó el área de Talent desde cero en Flux IT, Truenorth y Mindtech.",
      "Usamos IA para buscar y evaluar más rápido. Cada terna la revisa un reclutador antes de llegarte.",
    ],
    cta: "Hablá con Mariano →",
  },
  more: {
    eyebrow: "Más allá del reclutamiento",
    title: "Más de levelUp",
    items: [
      {
        title: "IA para equipos de HR",
        text: "Consultoría para sumar IA a tu proceso de reclutamiento.",
      },
      { title: "levelUp HR Academy", text: "Formación para reclutadores y líderes de HR." },
      {
        title: "ATS gratis",
        text: "El sistema de seguimiento de candidatos que usamos, abierto para tu equipo.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Preguntas frecuentes.",
    items: [
      {
        question: "¿Cómo se cobra?",
        answer: "Pagás un único fee cuando la persona empieza. Nada antes.",
      },
      {
        question: "¿Qué hace a un ingeniero apto para la era de la IA?",
        answer:
          "Buenos fundamentos más experiencia real con herramientas y modelos de IA. Evaluamos ambas cosas, no palabras de moda en un CV.",
      },
      {
        question: "¿En cuánto tiempo vemos candidatos?",
        answer: "[Primera terna en X días — tus condiciones]",
      },
      {
        question: "¿Qué pasa si la persona renuncia?",
        answer:
          "Tenés 90 días de garantía desde la fecha de ingreso. Si renuncia en ese plazo, la reemplazamos gratis.",
      },
    ],
  },
  closing: {
    title: "Tu próximo ingeniero senior ya está en nuestra red.",
    text: "Contanos el rol. Pagás cuando empieza.",
  },
  blog: {
    eyebrow: "Blog",
    title: "Bitácora del Reclutador.",
    lead: "Artículos de Mariano sobre contratación, procesos de selección e IA en reclutamiento. Publicados primero en su newsletter de LinkedIn.",
    filterLabel: "Filtrar artículos por tema",
    allTopics: "Todos",
    topics: {
      ai: "IA en recruiting",
      process: "Proceso y métricas",
      interviews: "Entrevistas y ofertas",
      roles: "Roles y búsquedas",
    },
    readCta: "Leer artículo →",
    backCta: "← Todos los artículos",
  },
  footer: { tagline: "Reclutamiento tech para la era de la IA" },
};
