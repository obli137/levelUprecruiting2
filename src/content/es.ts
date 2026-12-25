import type { HomeContent } from "./types";
import { consultingPath } from "@/lib/consulting";
import { atsUrl } from "@/lib/site";
import { consultingEs } from "./consulting/es";
import { talentDexEs } from "./talentdex/es";

export const es: HomeContent = {
  locale: "es",
  meta: {
    title: "levelUp — Reclutamiento tech para la era de la IA",
    description:
      "Reclutamiento tech con reclutadores al frente y potenciado con IA. Ingenieros senior que ya construyen con IA. Pagás cuando empiezan.",
  },
  emblemAlt: "Emblema de levelUp",
  contactCta: "Escribinos por WhatsApp",
  nav: {
    how: "Cómo funciona",
    roles: "Roles",
    pricing: "Precios",
    about: "Nosotros",
    more: "Más servicios",
    blog: "Blog",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
  },
  hero: {
    eyebrow: "Reclutamiento tech para la era de la IA",
    title: "Talento que vale la espera.",
    titleAccent: "Sin la espera.",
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
        count: "50.000",
        image: "/img/step-search.webp",
        imageAlt: "Emblema de radar",
      },
      {
        title: "Evaluación",
        text: "Entrevistas con reclutadores y evaluación técnica. Recibís una terna con el match skill por skill en 3 a 5 días hábiles.",
        count: "3",
        image: "/img/step-vetting.webp",
        imageAlt: "Emblema de escudo con tilde",
      },
      {
        title: "Contratación",
        text: "Entrevistás y elegís. Te ayudamos a cerrar la oferta. Pagás cuando empieza.",
        count: "1",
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
    pageCta: "Conocé al equipo →",
  },
  more: {
    eyebrow: "Más allá del reclutamiento",
    title: "Más de levelUp",
    items: [
      {
        title: "IA para equipos de HR",
        text: "Consultoría para sumar IA a tu proceso de reclutamiento.",
        link: { label: "Ver los programas →", href: consultingPath("es") },
      },
      { title: "levelUp HR Academy", text: "Formación para reclutadores y líderes de HR." },
      {
        title: "ATS gratis",
        text: "El sistema de seguimiento de candidatos que usamos, abierto para tu equipo.",
        link: { label: "Ir al ATS →", href: atsUrl },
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
        answer: "Presentamos los primeros candidatos en 3 a 5 días hábiles.",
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
  consulting: consultingEs,
  talentDex: talentDexEs,
  aboutPage: {
    metaTitle: "Nosotros",
    eyebrow: "Nosotros",
    title: "Hechos para contratar en Latinoamérica",
    lead: "levelUp ayuda a empresas de Estados Unidos a armar hubs de ingeniería en la región. Antes de empezar la búsqueda, definimos qué país encaja con el rol y cuánto cuesta realmente el talento.",
    photoCaption: "Congreso Argentino de RRHH",
    founder: {
      eyebrow: "Fundador",
      name: "Mariano Obligado",
      role: "Fundador de levelUp · LinkedIn Top Voice · Talent Acquisition",
      paragraphs: [
        "Mariano Obligado lleva quince años contratando equipos técnicos en Latinoamérica. Las empresas de Estados Unidos trabajan con él cuando abren un hub y necesitan una lectura del mercado: qué país tiene profundidad para el rol, qué seniority es realista y cuánto cuesta una buena contratación sumando salario, beneficios y el markup del contractor.",
        "Es LinkedIn Top Voice en Talent Acquisition y speaker en el Congreso Argentino de RRHH. Quien calibra el rol se hace cargo de la búsqueda, incluidos el país, el nivel y el presupuesto.",
      ],
      points: [
        "Qué país para qué rol, antes de empezar a contactar.",
        "El costo real de la contratación: salario, beneficios y markup.",
        "IA, datos, cloud y los ingenieros de producto que los rodean.",
        "Contratación directa. Sin fee hasta que empiezan.",
      ],
    },
    team: {
      title: "El equipo",
      text: "La búsqueda la llevan las personas de esta página. Trabajan el mercado latinoamericano todos los días.",
      members: [
        {
          name: "Mercedes Guevara Lynch",
          role: "Technical Recruiter",
          text: "Encuentra a los ingenieros y tiene la primera conversación.",
          image: "/img/team/mercedes.webp",
        },
        {
          name: "Martin Narvaja",
          role: "Recruiting Lead",
          text: "Lleva la búsqueda con el hiring manager, del brief a la oferta.",
          image: "/img/team/martin.webp",
        },
        {
          name: "Maria Vivequin",
          role: "Technical Recruiter",
          text: "Evalúa para el trabajo que el equipo realmente necesita.",
          image: "/img/team/maria.webp",
        },
      ],
    },
    closing: {
      title: "¿Abrís un hub o buscás un solo rol?",
      text: "Contanos el trabajo. Te recomendamos el país, el nivel y un rango de costo, y después te traemos personas que vale la pena entrevistar.",
    },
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
  chat: {
    open: "Hacé una pregunta",
    close: "Cerrar chat",
    title: "Preguntale a levelUp",
    note: "Asistente de IA. Puede equivocarse; confirmá los detalles por WhatsApp.",
    greeting:
      "Hola, soy el asistente de IA de levelUp. Preguntame sobre el proceso, los precios o la garantía.",
    questions: ["¿Cómo funciona el precio?", "¿En cuánto tiempo vemos candidatos?", "¿Qué roles cubren?"],
    inputLabel: "Tu pregunta",
    placeholder: "Escribí tu pregunta",
    send: "Enviar",
    typing: "Escribiendo una respuesta",
    error: "Ahora no puedo responder. Probá de nuevo o escribinos por WhatsApp.",
  },
  footer: { tagline: "Reclutamiento tech para la era de la IA" },
};
