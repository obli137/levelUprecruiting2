import type { TalentDexContent } from "./types";

export const talentDexEs: TalentDexContent = {
  eyebrow: "Guía de roles",
  title: "TalentDex",
  lead: "Qué hace realmente cada rol que contratamos, en palabras simples. Elegí uno para abrir su ficha.",
  description:
    "Guía en palabras simples de los roles tech que contrata levelUp: qué hace cada uno, qué entrega, qué herramientas usa y cuándo lo necesitás.",
  homeCta: "¿Qué hace cada rol? Abrí la TalentDex →",
  filterLabel: "Filtrar roles por tipo",
  allTypes: "Todos",
  types: { ai: "IA", data: "Datos", product: "Producto", cloud: "Cloud" },
  unknown: { title: "¿Otro rol?", cta: "Consultanos por WhatsApp" },
  back: "Todos los roles",
  previous: "Rol anterior",
  next: "Rol siguiente",
  focusTitle: "Dónde pone el foco",
  focusNote: "Es una guía sobre un rol típico. Cambia en cada empresa.",
  focusAreas: {
    models: "Modelos de IA",
    data: "Datos",
    interface: "Interfaz",
    infrastructure: "Infraestructura",
    people: "Usuarios y clientes",
  },
  focusValue: (value) => `${value} de 5`,
  does: "Qué hace",
  result: "Qué te deja",
  tools: "Herramientas habituales",
  hireWhen: "Te conviene cuando",
  versus: (name) => `En qué se diferencia: ${name}`,
  versusCta: (name) => `Ver ${name} →`,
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
  },
};
