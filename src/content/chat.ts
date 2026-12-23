/**
 * What the chat knows beyond the site copy, in Mariano's words (Spanish only: the chat
 * answers in the visitor's language). For the chat alone: never show these on a page. To teach it something new, add a question here.
 */
export const chatAnswers: { question: string; answer: string }[] = [
  {
    question: "¿Cuánto cobran?",
    answer:
      "El fee se calcula sobre el salario final de la persona contratada. Va de 0,8 a 1,5 salarios mensuales, según el perfil, el volumen y la modalidad de contratación.",
  },
  {
    question: "Si la persona no funciona y la despedimos, ¿la garantía cubre algo?",
    answer:
      "Sí. Tenemos una garantía de 90 días, que coincide con el típico período de prueba. Si la persona no funciona, buscamos su reemplazo sin cargo.",
  },
  {
    question: "¿Trabajan con exclusividad o podemos buscar también por nuestra cuenta o con otra agencia?",
    answer:
      "Estamos acostumbrados a complementarnos con equipos internos y otras agencias. Si nos dan exclusividad, podemos ofrecer un mejor fee.",
  },
  {
    question: "¿Quién contrata a la persona? ¿Qué modalidades manejan?",
    answer:
      "La contratan ustedes, bajo la modalidad que prefieran (direct hire). Si lo necesitan, también tenemos un modelo de subcontratación (staff augmentation).",
  },
  {
    question: "¿En qué países buscan talento? ¿Con empresas de qué países trabajan?",
    answer:
      "Nos diferenciamos por encontrar talento tech en Latinoamérica, aunque también cubrimos vacantes en Estados Unidos y en Europa. Trabajamos con empresas de producto y de servicios de Estados Unidos, Latinoamérica y Europa.",
  },
  {
    question: "¿Cómo evalúan técnicamente a los candidatos? ¿Quién hace la evaluación?",
    answer:
      "Nuestros entrevistadores tienen el conocimiento técnico para hacer un primer filtro de calidad. Los candidatos que presentamos ya pasaron esa evaluación.",
  },
  {
    question: "¿Cómo comprueban que alguien sabe trabajar con IA?",
    answer:
      "Tenemos un inventario de preguntas conductuales que nos permite determinar el nivel de fiabilidad de cada candidato.",
  },
  {
    question: "¿Cuánto tarda una búsqueda completa, desde el kickoff hasta que la persona empieza?",
    answer:
      "Depende del proceso interno de cada cliente. Puede variar entre 15 y 35 días corridos.",
  },
  {
    question: "¿Qué pasa si ninguno de los primeros candidatos nos convence?",
    answer:
      "Pedimos feedback lo más detallado posible y presentamos nuevos candidatos que cumplan con lo requerido.",
  },
  {
    question: "¿Pueden cubrir varias posiciones a la vez o armar un equipo entero? ¿Mejora el fee por volumen?",
    answer: "Sí, definitivamente, a las dos cosas.",
  },
  {
    question: "¿Qué necesitan de nosotros para empezar?",
    answer:
      "Recomendamos una primera llamada de kickoff para relevar el rol. Si es urgente, con una job description ya podemos arrancar.",
  },
];
