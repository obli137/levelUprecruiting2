import type { ConsultingContent } from "./types";

export const consultingEs: ConsultingContent = {
  metaTitle: "Consultoría de IA en recruiting",
  description:
    "Tres programas para sumar IA a tu proceso de reclutamiento: diagnóstico, sprint e implementación con AI Fluency.",
  eyebrow: "Consultoría IA",
  title: "IA en recruiting,",
  titleAccent: "con criterio de reclutador.",
  lead: "El método, el stack y los programas. La IA prepara. El equipo decide.",
  programsEyebrow: "Programas",
  programsTitle: "Empezá por acá",
  programCta: "Ver programa →",
  priceCta: "Consultar precio",
  program: {
    eyebrow: "Programa",
    howCta: "Ver cómo funciona",
    duration: "Duración",
    people: "Quiénes participan",
    audience: "¿Para quién es?",
    scope: "¿Sobre qué se trabaja?",
    steps: "Cómo funciona",
    deliverable: "Qué te llevás",
    faq: "Preguntas frecuentes",
    backCta: "← Todos los programas",
  },
  closing: {
    title: "Consultar precio",
    text: "Contanos el equipo y el proceso. Te respondemos por WhatsApp.",
  },
  programs: {
    diagnosis: {
      slug: "diagnostico",
      name: "Diagnóstico IA en Recruiting",
      description:
        "Dos semanas para mapear el proceso, elegir la capa prioritaria y salir con un plan de 90 días.",
      card: {
        audience: "Para equipos que no saben por dónde empezar.",
        format: "2 semanas · TA lead y 2 o 3 personas",
        deliverable: "Entregable: mapa del proceso, capa prioritaria y plan de 90 días.",
      },
      lead: "Para equipos que todavía no saben por dónde empezar.",
      duration: "2 semanas",
      people: "TA lead y 2 o 3 personas del equipo",
      audience:
        "Equipos de Talent Acquisition que quieren sumar IA y no tienen claro qué automatizar primero.",
      scope: [
        "Las seis capas del proceso: intake, sourcing, screening, entrevistas, follow-up y oferta.",
        "Dónde se pierde tiempo y dónde se rompe la experiencia del candidato.",
        "Qué puede preparar un agente y qué tiene que seguir decidiendo el equipo.",
      ],
      steps: [
        {
          title: "Arranque",
          text: "Una conversación con el TA lead para entender vacantes, stack y dolores.",
        },
        { title: "Mapa", text: "Recorremos el proceso real, no el que está en el slide." },
        {
          title: "Prioridad",
          text: "Elegimos la capa donde la IA mueve la aguja con menos riesgo.",
        },
        { title: "Plan", text: "Cerramos un plan de 90 días que el equipo puede ejecutar." },
      ],
      deliverable: "Mapa del proceso, capa prioritaria y plan de 90 días.",
      next: {
        program: "sprint",
        text: "Si ya saben por dónde duele, el paso siguiente es el sprint.",
        cta: "Ver el Sprint de Recruiting Conversacional →",
      },
      faq: [
        {
          question: "¿Hace falta tener IA en uso?",
          answer: "No. Este programa es para ordenar el punto de partida.",
        },
        {
          question: "¿Instalan agentes?",
          answer:
            "No. El entregable es el mapa y el plan. La construcción vive en el sprint o en la implementación.",
        },
        {
          question: "¿Quién tiene que estar?",
          answer: "El TA lead y dos o tres personas que operan el proceso.",
        },
        {
          question: "¿El precio está publicado?",
          answer: "No. Lo conversamos por WhatsApp según el equipo.",
        },
      ],
    },
    sprint: {
      slug: "sprint-recruiting-conversacional",
      name: "Sprint de Recruiting Conversacional",
      description:
        "Cuatro semanas para dejar una o dos automatizaciones en producción, sobre el ATS o el chat, con playbook.",
      card: {
        audience: "Para equipos que ya usan IA suelta.",
        format: "4 semanas · hasta 6 recruiters",
        deliverable:
          "Entregable: una o dos automatizaciones en producción, sobre el ATS o el chat, con playbook.",
      },
      lead: "Para equipos que ya usan IA suelta y quieren algo en producción.",
      duration: "4 semanas",
      people: "Hasta 6 recruiters",
      audience:
        "Equipos que prueban prompts y chats, pero todavía no tienen un flujo que el resto pueda usar.",
      scope: [
        "Una o dos automatizaciones sobre el ATS o el chat que ya usan.",
        "Criterio de reclutador: qué prepara la IA y qué decide la persona.",
        "El playbook para que no dependa de quien lo armó.",
      ],
      steps: [
        {
          title: "Elegir el flujo",
          text: "Definimos una o dos automatizaciones con dueño y criterio de éxito.",
        },
        { title: "Construir", text: "Las dejamos corriendo sobre el ATS o el chat del equipo." },
        {
          title: "Probar con vacantes reales",
          text: "El equipo las usa en búsquedas abiertas y ajustamos.",
        },
        {
          title: "Dejar el playbook",
          text: "Documentamos cómo operarlo, revisarlo y frenarlo.",
        },
      ],
      deliverable:
        "Una o dos automatizaciones en producción, sobre el ATS o el chat, con playbook.",
      next: {
        program: "implementation",
        text: "Si quieren el sistema completo, el paso siguiente es la implementación.",
        cta: "Ver Implementación + AI Fluency →",
      },
      faq: [
        {
          question: "¿Cambian el ATS?",
          answer: "No. Trabajamos sobre el ATS o el chat que el equipo ya usa.",
        },
        {
          question: "¿Cuántas automatizaciones?",
          answer: "Una o dos. El sprint no intenta cubrir las seis capas.",
        },
        {
          question: "¿Hace falta el diagnóstico antes?",
          answer:
            "Ayuda si el equipo no sabe qué flujo elegir. No es obligatorio si la prioridad ya está clara.",
        },
        {
          question: "¿Quién participa?",
          answer: "Hasta seis recruiters que van a operar lo que quede en producción.",
        },
      ],
    },
    implementation: {
      slug: "implementacion",
      name: "Implementación + AI Fluency",
      description:
        "De ocho a doce semanas para agentes, workflows, documentación, capacitación y métricas del equipo de TA.",
      card: {
        audience: "Para equipos que quieren el sistema completo.",
        format: "8 a 12 semanas · equipo de TA y hiring managers",
        deliverable: "Entregable: agentes y workflows, documentación, capacitación y métricas.",
      },
      lead: "Para equipos que quieren el sistema completo, no una prueba suelta.",
      duration: "8 a 12 semanas",
      people: "Equipo de TA y hiring managers",
      audience:
        "Equipos que ya decidieron sumar IA al proceso y necesitan agentes, forma de trabajar y criterio compartido.",
      scope: [
        "Agentes y workflows en las capas que el diagnóstico marcó como prioridad.",
        "Documentación para operar, revisar y frenar lo que la IA prepara.",
        "AI Fluency para recruiters y hiring managers, más las métricas del sistema.",
      ],
      steps: [
        {
          title: "Alcance",
          text: "Partimos del mapa y del plan. Si no existe, lo armamos en las primeras semanas.",
        },
        { title: "Construcción", text: "Agentes y workflows sobre el stack actual." },
        {
          title: "Criterio",
          text: "Capacitamos al equipo en AI Fluency: qué delegar, qué preguntar y qué no soltar.",
        },
        {
          title: "Operación",
          text: "Dejamos documentación y métricas para seguir sin nosotros en el medio.",
        },
      ],
      deliverable: "Agentes y workflows, documentación, capacitación y métricas.",
      faq: [
        {
          question: "¿Reemplaza al equipo?",
          answer: "No. La IA prepara. El equipo decide.",
        },
        {
          question: "¿Incluye AI Fluency?",
          answer: "Sí. La capacitación es parte del programa, no un adicional.",
        },
        {
          question: "¿Hace falta haber hecho el diagnóstico?",
          answer: "Conviene. Si no lo hicieron, las primeras semanas cubren el mapa.",
        },
        {
          question: "¿Publican el precio?",
          answer: "No. Lo conversamos por WhatsApp según alcance y equipo.",
        },
        { question: "¿Qué stack usan?", answer: "El que ya tiene el equipo." },
      ],
    },
  },
};
