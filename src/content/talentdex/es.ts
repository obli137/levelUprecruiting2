import type { TalentDexContent } from "./types";

export const talentDexEs: TalentDexContent = {
  eyebrow: "Guía de roles",
  title: "TalentDex",
  lead: "Qué hace realmente cada rol que contratamos, en palabras simples. Elegí uno para abrir su ficha.",
  description:
    "Guía en palabras simples de los roles tech que contrata levelUp: qué hace cada uno, qué entrega, qué herramientas usa y cuándo lo necesitás.",
  home: {
    eyebrow: "Roles que cubrimos",
    title: "Conocemos por dentro los roles que contratamos.",
    text: "Qué hace cada uno, cuándo lo necesitás y con qué otro rol se confunde. Elegí uno.",
    open: "Abrir la ficha completa →",
    all: (count) => `Ver los ${count} roles en la TalentDex →`,
  },
  filterLabel: "Filtrar roles por tipo",
  allTypes: "Todos",
  types: {
    ai: "IA",
    data: "Datos",
    software: "Software",
    cloud: "Cloud",
    quality: "Calidad",
    design: "Diseño",
    product: "Producto",
    business: "Negocio",
    leadership: "Liderazgo",
  },
  unknown: { title: "¿Otro rol?", cta: "Consultanos por WhatsApp" },
  back: "Todos los roles",
  previous: "Rol anterior",
  next: "Rol siguiente",
  focusTitle: "Dónde pone el foco",
  focusNote: "Es una guía sobre un rol típico. Cambia en cada empresa.",
  focusAreas: {
    code: "Código",
    models: "Modelos de IA",
    data: "Datos",
    interface: "Interfaz",
    infrastructure: "Infraestructura",
    people: "Usuarios y clientes",
    team: "Equipo y estrategia",
  },
  focusValue: (value) => `${value} de 5`,
  does: "Qué hace",
  result: "Qué te deja",
  tools: "Herramientas habituales",
  aliases: "También se publica como",
  hireWhen: "Te conviene cuando",
  versus: (name) => `En qué se diferencia: ${name}`,
  versusCta: (name) => `Ver ${name} →`,
  closing: {
    title: "¿Buscás alguno de estos roles?",
    text: "Contanos qué necesitás. Pagás cuando empieza.",
  },
  roles: {
    "ai-engineer": {
      summary:
        "Construye funciones de producto sobre modelos de IA que ya existen: asistentes, búsqueda en tus documentos, agentes que completan tareas.",
      does: [
        "Conecta modelos de lenguaje con tus datos y tus herramientas.",
        "Diseña las instrucciones, el contexto y los límites con los que trabaja el modelo.",
        "Escribe evals: pruebas que miden si las respuestas son buenas.",
        "Mantiene a raya el tiempo de respuesta y el costo por uso.",
      ],
      result: "Una función de IA que tus clientes usan, con una forma de saber cuándo falla.",
      hireWhen: "Tenés un caso de uso para IA y necesitás que funcione dentro de tu producto, más allá de la demo.",
      versus: {
        role: "ml-engineer",
        text: "El AI Engineer parte de un modelo que ya existe y construye con él. El ML Engineer entrena modelos con tus propios datos.",
      },
    },
    "ml-engineer": {
      summary:
        "Entrena modelos que aprenden de tus datos para predecir, clasificar o recomendar, y los lleva a producción.",
      does: [
        "Convierte una pregunta de negocio en algo que un modelo puede predecir.",
        "Prepara los datos de entrenamiento y elige las señales que importan.",
        "Entrena, compara y ajusta modelos.",
        "Pone en producción el modelo elegido y controla que siga siendo preciso.",
      ],
      result: "Un modelo propio que toma una decisión concreta: detectar fraude, proyectar demanda, ordenar resultados.",
      hireWhen: "Tenés datos históricos y una decisión que se repite muchas veces por día.",
      versus: {
        role: "mlops-engineer",
        text: "El ML Engineer crea el modelo. El MLOps Engineer construye la plataforma donde se entrena, se despliega y se monitorea.",
      },
    },
    "mlops-engineer": {
      summary:
        "Construye y opera la plataforma que le permite a un equipo entrenar, desplegar y monitorear modelos sin hacerlo a mano.",
      does: [
        "Automatiza el camino de un modelo, del experimento a producción.",
        "Guarda versiones de modelos y datos, para poder reproducir cualquier resultado.",
        "Monitorea los modelos y avisa cuando baja su calidad.",
        "Administra el cómputo, incluidas las GPU, y lo que cuesta.",
      ],
      result: "Un proceso donde actualizar un modelo es rutina, y volver atrás también.",
      hireWhen: "Ya tenés varios modelos en producción y cada actualización depende de una sola persona.",
      versus: {
        role: "cloud-engineer",
        text: "Los dos trabajan en infraestructura. El MLOps Engineer se especializa en lo que necesitan los modelos: datos de entrenamiento, versiones, evaluación y pérdida de precisión.",
      },
    },
    "forward-deployed-engineer": {
      summary:
        "Trabaja junto a tu cliente para entender su problema, construir la solución y dejarla funcionando en su operación.",
      does: [
        "Habla con usuarios y líderes para aprender cómo funciona realmente el proceso.",
        "Define el alcance técnico y construye la integración o la aplicación.",
        "La despliega con los datos, los permisos y los sistemas del cliente.",
        "Acompaña la adopción y lleva lo aprendido al equipo de producto.",
      ],
      result: "Tu producto funcionando dentro de la operación de un cliente, y gente que lo usa.",
      hireWhen: "Tu producto necesita adaptarse a cada cliente y las ventas se traban entre la demo y producción.",
      versus: {
        role: "product-engineer",
        text: "El Forward Deployed Engineer construye para un cliente por vez, cerca de su equipo. El Product Engineer construye para todos tus usuarios.",
      },
    },
    "data-scientist": {
      summary:
        "Usa datos y estadística para responder preguntas de negocio y anticipar lo que va a pasar.",
      does: [
        "Convierte una duda del negocio en una pregunta que los datos pueden responder.",
        "Explora los datos y pone a prueba hipótesis.",
        "Diseña experimentos y mide su efecto.",
        "Arma prototipos de modelos predictivos y explica sus resultados.",
      ],
      result: "Respuestas con evidencia detrás, y modelos que muestran si una idea vale la pena.",
      hireWhen: "Tenés muchos datos y las decisiones importantes todavía dependen de la intuición.",
      versus: {
        role: "ml-engineer",
        text: "El Data Scientist investiga y prueba si conviene construir un modelo. El ML Engineer lo lleva a producción y lo mantiene funcionando.",
      },
    },
    "data-engineer": {
      summary:
        "Construye las cañerías que juntan los datos de todos los sistemas, los limpian y los dejan listos para usar.",
      does: [
        "Conecta las fuentes: aplicaciones, bases de datos, servicios externos.",
        "Arma pipelines que mueven y transforman los datos en horario.",
        "Diseña el warehouse donde se guarda todo.",
        "Detecta datos faltantes, atrasados o erróneos antes que los demás.",
      ],
      result: "Datos completos y al día en un solo lugar, para reportes, productos y modelos.",
      hireWhen: "Tus datos están repartidos entre sistemas y alguien los junta a mano.",
      versus: {
        role: "analytics-engineer",
        text: "El Data Engineer lleva los datos al warehouse. El Analytics Engineer los convierte en tablas y métricas que el negocio entiende.",
      },
    },
    "analytics-engineer": {
      summary:
        "Convierte datos crudos en tablas y métricas claras, para que toda la empresa trabaje con los mismos números.",
      does: [
        "Acuerda con cada equipo qué significa cada métrica.",
        "Modela los datos en el warehouse con código probado y versionado.",
        "Documenta de dónde sale cada número.",
        "Prepara la base para tableros y análisis.",
      ],
      result: "Una sola definición para cada métrica y reportes en los que la gente confía.",
      hireWhen: "Dos equipos llegan con números distintos para la misma pregunta.",
      versus: {
        role: "data-engineer",
        text: "El Analytics Engineer trabaja cerca del negocio, en el significado y las métricas. El Data Engineer se ocupa de juntar y mover los datos.",
      },
    },
    "data-analyst": {
      summary:
        "Lee los datos de la empresa y los convierte en reportes y respuestas que ayudan a decidir.",
      does: [
        "Responde con datos las preguntas de ventas, producto o finanzas.",
        "Arma tableros para seguir el negocio.",
        "Detecta cambios y explica qué hay detrás.",
        "Controla que los números estén bien antes de compartirlos.",
      ],
      result: "Reportes claros y respuestas a tiempo para tomar una decisión.",
      hireWhen: "Tus equipos piden datos todas las semanas y nadie tiene tiempo de prepararlos.",
      versus: {
        role: "analytics-engineer",
        text: "El Data Analyst usa los datos para responder preguntas. El Analytics Engineer construye las tablas y métricas de donde salen esas respuestas.",
      },
    },
    "product-engineer": {
      summary:
        "Lleva un problema de usuario desde la primera conversación hasta una función en producción, y decide buena parte del camino.",
      does: [
        "Habla con usuarios y mira cómo usan el producto.",
        "Propone qué construir y qué dejar afuera.",
        "Construye la función de punta a punta, muchas veces en versiones chicas.",
        "Mide si resolvió el problema y ajusta.",
      ],
      result: "Funciones que resuelven un problema del usuario, entregadas sin una especificación detallada.",
      hireWhen: "Tenés un equipo chico y necesitás ingenieros que también tomen decisiones de producto.",
      versus: {
        role: "full-stack-engineer",
        text: "Pueden compartir las mismas habilidades técnicas. El Product Engineer también se hace cargo de qué se construye y de si funcionó.",
      },
    },
    "full-stack-engineer": {
      summary:
        "Trabaja en todas las capas de una aplicación: las pantallas que ve la gente, la lógica que hay detrás y la base de datos.",
      does: [
        "Construye funciones completas, del botón al dato guardado.",
        "Diseña las APIs que conectan la interfaz con el servidor.",
        "Resuelve problemas que cruzan varias capas.",
        "Prueba y despliega su propio trabajo.",
      ],
      result: "Funciones completas, sin pases de mano entre frontend y backend.",
      hireWhen: "Estás construyendo una primera versión, o tu equipo necesita a alguien que se mueva por todo el código.",
      versus: {
        role: "backend-engineer",
        text: "El Full-stack Engineer cubre toda la aplicación. El Backend Engineer va más a fondo en el servidor: escala, datos y confiabilidad.",
      },
    },
    "frontend-engineer": {
      summary:
        "Construye lo que la gente ve y toca: pantallas claras, rápidas y que funcionan en cualquier dispositivo.",
      does: [
        "Convierte diseños en interfaces que funcionan.",
        "Arma componentes reutilizables, para que el producto se vea consistente.",
        "Mejora la velocidad de carga y de respuesta.",
        "Se asegura de que todos puedan usarlo, incluidas las personas con discapacidad.",
      ],
      result: "Una interfaz fácil de usar y fácil de ampliar.",
      hireWhen: "Tu producto funciona, pero se siente lento, inconsistente o difícil de usar.",
      versus: {
        role: "full-stack-engineer",
        text: "El Frontend Engineer se especializa en la interfaz. El Full-stack Engineer también cubre el servidor y la base de datos, con menos profundidad en cada uno.",
      },
    },
    "backend-engineer": {
      summary:
        "Construye la parte del producto que nadie ve: las reglas de negocio, los datos y los servicios de los que depende todo lo demás.",
      does: [
        "Diseña y construye APIs y servicios.",
        "Modela la base de datos y la mantiene rápida.",
        "Integra pagos, inicio de sesión y otros sistemas externos.",
        "Prepara el sistema para más usuarios y para las fallas.",
      ],
      result: "Servicios que responden rápido, protegen los datos y aguantan a medida que crecés.",
      hireWhen: "El producto se pone lento o falla con más usuarios, o sus reglas de negocio se vuelven complejas.",
      versus: {
        role: "cloud-engineer",
        text: "El Backend Engineer escribe los servicios. El Cloud Engineer construye el entorno donde corren.",
      },
    },
    "mobile-engineer": {
      summary:
        "Construye las aplicaciones que la gente instala en el teléfono, para iPhone, Android o los dos.",
      does: [
        "Construye las pantallas y la lógica de la aplicación.",
        "Usa lo que ofrece el teléfono: cámara, ubicación, notificaciones.",
        "Logra que funcione con mala conexión y poca batería.",
        "Publica versiones en las tiendas y sigue los errores.",
      ],
      result: "Una aplicación rápida, estable y disponible en las tiendas.",
      hireWhen: "Tus clientes usan el producto sobre todo en el teléfono, o necesitan funciones que un sitio no puede dar.",
      versus: {
        role: "frontend-engineer",
        text: "El Mobile Engineer construye aplicaciones que se instalan. El Frontend Engineer construye interfaces que se abren en el navegador.",
      },
    },
    "salesforce-developer": {
      summary:
        "Adapta Salesforce a la forma en que tu empresa vende y atiende clientes, con código donde la configuración estándar no alcanza.",
      does: [
        "Construye pantallas, automatizaciones y reglas de negocio dentro de Salesforce.",
        "Lo conecta con tus otros sistemas, como facturación o soporte.",
        "Mantiene limpios los datos de clientes y en orden los permisos.",
        "Prueba y publica cambios sin interrumpir al equipo de ventas.",
      ],
      result: "Un CRM que sigue tu proceso y le ahorra trabajo manual al equipo.",
      hireWhen: "Tu equipo esquiva Salesforce con planillas, o la configuración ya no cubre lo que necesitás.",
      versus: {
        role: "backend-engineer",
        text: "El Salesforce Developer construye dentro de una plataforma y conoce sus reglas y sus límites. El Backend Engineer construye servicios desde cero, con cualquier tecnología.",
      },
    },
    "cloud-engineer": {
      summary:
        "Diseña y mantiene la infraestructura en la nube donde corre tu software: servidores, redes, permisos y backups.",
      does: [
        "Define la infraestructura como código, para poder revisarla y repetirla.",
        "Automatiza la publicación de versiones nuevas.",
        "Configura la seguridad, los accesos y los backups.",
        "Vigila la disponibilidad y la factura mensual.",
      ],
      result: "Un entorno estable y seguro, donde publicar una versión nueva es rutina.",
      hireWhen: "Publicar es lento o riesgoso, o la factura de la nube crece y nadie la puede explicar.",
      versus: {
        role: "backend-engineer",
        text: "El Cloud Engineer cuida el terreno donde corre el software. El Backend Engineer construye el software.",
      },
    },
    "devops-sre": {
      summary:
        "Hace que publicar software sea rápido y seguro, y lo mantiene funcionando cuando algo falla.",
      does: [
        "Automatiza el camino desde un cambio de código hasta producción.",
        "Arma el monitoreo y las alertas que detectan los problemas temprano.",
        "Lidera la respuesta ante caídas y la revisión posterior.",
        "Acuerda con el equipo cuánta falla es aceptable, y la mide.",
      ],
      result: "Publicaciones frecuentes, caídas más cortas y datos claros sobre qué tan confiable es el sistema.",
      hireWhen: "Cada publicación es un evento, o te enterás de las caídas por tus clientes.",
      versus: {
        role: "cloud-engineer",
        text: "El DevOps / SRE trabaja en cómo se publica el software y cómo se mantiene en pie. El Cloud Engineer trabaja en la infraestructura que hay debajo. En equipos chicos, una persona hace las dos cosas.",
      },
    },
    "security-engineer": {
      summary:
        "Protege tus sistemas y datos: encuentra los puntos débiles antes que un atacante y prepara la respuesta.",
      does: [
        "Revisa código, sistemas y accesos en busca de riesgos.",
        "Pone a prueba las defensas con ataques controlados.",
        "Monitorea actividad sospechosa y responde a incidentes.",
        "Ayuda a cumplir los requisitos de seguridad de clientes y auditorías.",
      ],
      result: "Riesgos conocidos y priorizados, y un plan para cuando algo pase.",
      hireWhen: "Manejás datos sensibles, o un cliente grande te pide garantías de seguridad antes de firmar.",
      versus: {
        role: "cloud-engineer",
        text: "El Security Engineer busca cómo se podría atacar un sistema. El Cloud Engineer construye y mantiene la infraestructura, y la seguridad es una parte de su trabajo.",
      },
    },
    "solutions-architect": {
      summary:
        "Diseña cómo encajan las piezas de un sistema para resolver una necesidad de negocio, antes de que el equipo empiece a construir.",
      does: [
        "Convierte requisitos de negocio en un diseño técnico.",
        "Compara opciones y explica el costo, el riesgo y el tiempo de cada una.",
        "Define cómo se conectan los sistemas y cómo comparten datos.",
        "Acompaña a los equipos que lo construyen y ajusta el diseño.",
      ],
      result: "Un diseño que entienden negocio e ingeniería, con las decisiones y sus costos por escrito.",
      hireWhen: "Vas a conectar varios sistemas, migrar una plataforma o vender proyectos complejos a clientes grandes.",
      versus: {
        role: "staff-engineer",
        text: "El Solutions Architect parte de una necesidad de negocio o de un cliente y diseña la solución. El Staff Engineer trabaja dentro del equipo de ingeniería y sigue cerca del código en el tiempo.",
      },
    },
    "manual-qa": {
      summary:
        "Usa el producto como lo haría una persona real y busca lo que se rompe antes de que lo encuentren tus usuarios.",
      does: [
        "Diseña casos de prueba a partir de lo que el producto debería hacer.",
        "Explora el producto sin guion para encontrar fallas inesperadas.",
        "Reporta cada problema con los pasos para reproducirlo.",
        "Confirma que los arreglos funcionan y que no se rompió otra cosa.",
      ],
      result: "Menos problemas en producción y reportes claros con los que el equipo puede trabajar.",
      hireWhen: "Los errores los encuentran tus usuarios, o los desarrolladores prueban su propio trabajo sin tiempo para hacerlo bien.",
      versus: {
        role: "qa-automation-engineer",
        text: "Manual QA aporta criterio humano en funciones nuevas o que cambian. El QA Automation Engineer escribe código que repite los controles ya conocidos.",
      },
    },
    "qa-automation-engineer": {
      summary:
        "Escribe programas que prueban tu producto de forma automática cada vez que alguien cambia el código.",
      does: [
        "Decide qué controles conviene automatizar.",
        "Escribe pruebas para pantallas, APIs y recorridos completos de usuario.",
        "Las ejecuta en cada cambio, antes de que llegue a producción.",
        "Mantiene las pruebas rápidas y confiables, para que el equipo les crea.",
      ],
      result: "Una red de seguridad que avisa en minutos cuando un cambio rompe algo.",
      hireWhen: "Probar todo a mano antes de cada publicación lleva días.",
      versus: {
        role: "manual-qa",
        text: "El QA Automation Engineer programa controles repetibles. Manual QA explora y juzga lo que un programa no puede, por ejemplo si algo resulta confuso.",
      },
    },
    "product-designer": {
      summary:
        "Decide cómo tiene que funcionar y verse el producto para resolver un problema de usuario, de la primera idea al diseño final.",
      does: [
        "Ayuda a definir el problema junto con producto e ingeniería.",
        "Boceta y prototipa varias soluciones.",
        "Las prueba con usuarios antes de construir.",
        "Diseña las pantallas finales y las sigue hasta que se publican.",
      ],
      result: "Una solución probada con usuarios y lista para construir, con los motivos que la sostienen.",
      hireWhen: "Tenés un producto digital y las decisiones de diseño las toma quien programa la pantalla.",
      versus: {
        role: "ux-ui-designer",
        text: "El Product Designer también participa en qué construir y mide su efecto. El UX/UI Designer se concentra en cómo funcionan y se ven las pantallas.",
      },
    },
    "ux-ui-designer": {
      summary:
        "Diseña las pantallas de una aplicación o un sitio: cómo se recorren y cómo se ven.",
      does: [
        "Organiza la información y los pasos de cada recorrido.",
        "Dibuja wireframes y después las pantallas finales.",
        "Define colores, tipografía y componentes en un sistema de diseño.",
        "Prepara los archivos y detalles que necesitan los desarrolladores.",
      ],
      result: "Pantallas claras y consistentes, que se pueden construir sin adivinar.",
      hireWhen: "Vas a lanzar o rediseñar una aplicación o un sitio y necesitás diseñar las pantallas.",
      versus: {
        role: "frontend-engineer",
        text: "El UX/UI Designer diseña las pantallas. El Frontend Engineer las convierte en código que funciona.",
      },
    },
    "ux-researcher": {
      summary:
        "Averigua qué necesitan tus usuarios y dónde se traban, hablando con ellos y viéndolos usar el producto.",
      does: [
        "Planifica qué necesita aprender el equipo y cómo aprenderlo.",
        "Hace entrevistas, encuestas y pruebas de usabilidad.",
        "Encuentra patrones en lo que la gente dice y hace.",
        "Convierte los hallazgos en recomendaciones para producto y diseño.",
      ],
      result: "Decisiones basadas en evidencia de usuarios reales.",
      hireWhen: "El equipo discute qué quieren los usuarios y nadie les preguntó.",
      versus: {
        role: "business-analyst",
        text: "El UX Researcher estudia a las personas que usan el producto. El Business Analyst estudia cómo trabaja la empresa y qué necesita de un sistema.",
      },
    },
    "product-manager": {
      summary:
        "Decide qué problemas tiene que resolver el producto y en qué orden, y logra que todos trabajen hacia el mismo objetivo.",
      does: [
        "Aprende de los usuarios, del mercado y de los datos.",
        "Define prioridades y explica por qué.",
        "Acuerda con diseño e ingeniería qué se construye.",
        "Mide el resultado y decide cómo seguir.",
      ],
      result: "Un producto con rumbo: el equipo sabe qué construye y para qué.",
      hireWhen: "La lista de pedidos no para de crecer y las prioridades cambian según quién pide.",
      versus: {
        role: "project-manager",
        text: "El Product Manager decide qué construir y por qué. El Project Manager se asegura de que lo decidido se entregue a tiempo.",
      },
    },
    "business-analyst": {
      summary:
        "Traduce entre el negocio y el equipo técnico: qué necesita la empresa y qué hay que construir.",
      does: [
        "Releva cómo funciona hoy un proceso y dónde falla.",
        "Reúne los requisitos de cada área y resuelve las contradicciones.",
        "Los escribe de forma que el equipo técnico los pueda construir.",
        "Verifica que lo entregado resuelva la necesidad original.",
      ],
      result: "Requisitos claros y acordados por todos, antes de invertir en desarrollo.",
      hireWhen: "Los proyectos vuelven atrás porque lo que se construyó no es lo que pidió el negocio.",
      versus: {
        role: "solutions-architect",
        text: "El Business Analyst define qué necesita el negocio. El Solutions Architect define cómo lo va a resolver la tecnología.",
      },
    },
    "project-manager": {
      summary:
        "Coordina personas, fechas y presupuesto para que un proyecto termine como se acordó.",
      does: [
        "Planifica las etapas, las fechas y quién hace qué.",
        "Sigue el avance y avisa temprano cuando algo se atrasa.",
        "Resuelve trabas entre equipos y proveedores.",
        "Mantiene al tanto a clientes y dirección.",
      ],
      result: "Proyectos que terminan, sin sorpresas de fechas ni de costo.",
      hireWhen: "Varios equipos o proveedores dependen unos de otros y nadie ve el plan completo.",
      versus: {
        role: "engineering-manager",
        text: "El Project Manager cuida el plan de un proyecto. El Engineering Manager cuida a las personas de un equipo, más allá de un proyecto puntual.",
      },
    },
    "technical-recruiter": {
      summary:
        "Encuentra, evalúa y suma talento tech, y entiende el rol lo suficiente para distinguir un buen perfil de un buen CV.",
      does: [
        "Define con el hiring manager qué necesita realmente el rol.",
        "Busca personas que no están buscando trabajo e inicia la conversación.",
        "Entrevista y filtra antes de que el equipo técnico invierta su tiempo.",
        "Acompaña a la persona y a la empresa hasta la oferta.",
      ],
      result: "Una lista corta de personas que pueden hacer el trabajo y lo quieren.",
      hireWhen: "Tus ingenieros pasan horas entrevistando a gente que no encaja, o las búsquedas clave llevan meses abiertas.",
      versus: {
        role: "engineering-manager",
        text: "El Technical Recruiter encuentra y evalúa candidatos para el rol. El Engineering Manager toma la decisión de contratar y después lidera a la persona.",
      },
    },
    "staff-engineer": {
      summary:
        "Una persona de ingeniería muy senior que resuelve los problemas que cruzan varios equipos y marca el rumbo técnico, sin tener gente a cargo.",
      does: [
        "Toma los problemas técnicos más difíciles o riesgosos.",
        "Propone un rumbo técnico y logra que los equipos lo acuerden.",
        "Revisa los diseños clave antes de que cambiarlos sea caro.",
        "Ayuda a crecer a otros ingenieros.",
      ],
      result: "Decisiones técnicas que se sostienen en el tiempo y equipos que construyen en la misma dirección.",
      hireWhen: "Varios equipos resuelven el mismo problema de formas distintas, o nadie se hace cargo de las grandes decisiones técnicas.",
      versus: {
        role: "engineering-manager",
        text: "Los dos lideran. El Staff Engineer lidera desde el trabajo técnico. El Engineering Manager lidera personas: contratación, crecimiento y prioridades.",
      },
    },
    "engineering-manager": {
      summary:
        "Lidera un equipo de ingeniería: quiénes lo integran, en qué trabajan y cómo crecen.",
      does: [
        "Contrata, da feedback y acompaña la carrera de cada persona.",
        "Acuerda prioridades con producto y cuida el foco del equipo.",
        "Destraba lo que frena el trabajo.",
        "Responde por lo que el equipo entrega y cuándo.",
      ],
      result: "Un equipo estable que entrega de forma predecible y quiere quedarse.",
      hireWhen: "Una sola persona lidera a demasiados ingenieros, o tu mejor desarrollador pasa el día en reuniones.",
      versus: {
        role: "cto",
        text: "El Engineering Manager lidera uno o pocos equipos en el día a día. El CTO define la estrategia de tecnología de toda la empresa.",
      },
    },
    "cto": {
      summary:
        "Define el rumbo tecnológico de la empresa y responde por él ante el CEO, el directorio y los clientes.",
      does: [
        "Decide qué construir, qué comprar y qué dejar de mantener.",
        "Diseña la organización de ingeniería y contrata a sus líderes.",
        "Administra el presupuesto de tecnología, la seguridad y el riesgo.",
        "Explica la tecnología en términos de negocio, y el negocio al equipo.",
      ],
      result: "Una estrategia de tecnología atada al negocio y una organización capaz de llevarla adelante.",
      hireWhen: "La tecnología es central en tu negocio y nadie en la mesa de dirección es responsable de ella.",
      versus: {
        role: "staff-engineer",
        text: "El CTO decide el rumbo, el presupuesto y la organización. El Staff Engineer va a fondo en problemas técnicos puntuales y no gestiona la organización.",
      },
    },
  },
};
