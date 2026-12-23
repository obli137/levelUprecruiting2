Hace unos días apareció un modelo de inteligencia artificial que rompe con todo lo que venimos usando. No escribe emails, no resume CVs ni redacta descripciones de puesto. No genera una sola palabra.

Se llama **Jev**, lo creó TypeSafe AI, y detrás está Diogo Almeida, uno de los investigadores que trabajó en OpenAI en la tecnología que hizo posible ChatGPT.

Lo único que hace Jev es responder preguntas cerradas. Y justamente por eso vale la pena prestarle atención si trabajás en reclutamiento.

## Primero, ¿qué es y por qué es distinto?

Daniel Kahneman hablaba de dos formas de pensar. El **Sistema 1** es rápido e intuitivo: el juicio que hace un recruiter con experiencia cuando mira un CV y en diez segundos sabe si "hay algo ahí". El **Sistema 2** es lento y deliberado: sentarse a analizar, comparar y argumentar.

ChatGPT, Claude y compañía funcionan más parecido al Sistema 2: piensan escribiendo, palabra por palabra. Jev se presenta como el primer modelo "Sistema 1". Le das un texto y una pregunta, y te devuelve una decisión al instante.

Esa decisión tiene solo tres formatos posibles:

- **Elegir entre opciones**. Por ejemplo: "¿Este candidato es junior, semi senior o senior?"
- **Ubicar algo en una escala**. Por ejemplo: "¿Qué nivel de experiencia en liderazgo muestra este CV, del 1 al 5?"
- **Responder sí o no**. Por ejemplo: "¿El CV menciona experiencia en ventas B2B?"

Y en cada respuesta te dice **qué tan seguro está**. Ese detalle, que parece menor, es lo más importante de todo el modelo. Ya vamos a llegar ahí.

Hay otras dos diferencias que importan:

- **Es absurdamente barato y rápido**. Según la empresa, entre 40 y 400 veces más barato que los modelos tradicionales, y responde en menos de medio segundo.
- **No puede inventar respuestas fuera del menú**. Si le das tres opciones, te va a devolver una de esas tres. Se puede equivocar de opción, pero no va a salir con algo que no existe.

## Dónde SÍ va a impactar

### 1. Evaluar a todos los candidatos, no solo a los primeros 50

Cualquier recruiter sabe esto, aunque no lo diga en voz alta: cuando una búsqueda recibe 800 postulaciones, los últimos CVs reciben mucha menos atención que los primeros.

Con Jev, evaluar un CV cuesta una fracción de centavo. Hice la cuenta: evaluar cien mil perfiles contra una búsqueda saldría alrededor de diez dólares. El costo deja de ser una excusa para no mirar a todos.

### 2. La base de datos deja de ser un cementerio

Este es, para mí, el cambio más grande.

Todas las empresas tienen miles de candidatos en su ATS que se postularon alguna vez y nunca más fueron contactados. Con cada búsqueda nueva empezamos de cero, publicando el aviso otra vez.

Con un modelo así de barato, cada búsqueda nueva se puede evaluar automáticamente contra **toda la base histórica**. El candidato que quedó segundo hace un año para otra posición puede ser el ideal para la de hoy. Hasta ahora nadie lo hacía porque era caro y lento. Ahora deja de serlo.

### 3. Un matching que se puede explicar

Muchas herramientas de "matching con IA" hoy te dan un número mágico: "Este candidato tiene 87% de compatibilidad". ¿Por qué 87? Nadie sabe.

Jev funciona mejor si en lugar de una pregunta gigante le hacés muchas preguntas chiquitas. ¿Tiene experiencia en el sector? ¿Lideró equipos? ¿Maneja la herramienta X? Después, **vos decidís cuánto pesa cada cosa**.

Para un puesto de líder, el liderazgo vale 40%. Para un especialista, vale 10%. El criterio queda escrito, a la vista, y se puede ajustar y auditar. Eso es mucho más honesto que un porcentaje salido de una caja negra.

### 4. La IA que dice "no sé"

Volvamos a lo de la confianza.

Uno de los problemas más serios de la IA generativa es que responde con la misma seguridad cuando sabe que cuando no sabe. Jev, en cambio, acompaña cada respuesta con un nivel de certeza, y eso permite diseñar procesos con tres carriles:

- **Alta seguridad**: la herramienta avanza sola.
- **Seguridad media**: se marca para revisión.
- **Baja seguridad**: va directo a una persona.

Esto es lo que venimos pidiendo desde HR: que la IA se ocupe del volumen y que las personas se ocupen de los casos que realmente necesitan criterio humano.

### 5. Entrevistas evaluadas por competencias

Si alguna vez trabajaste con escalas de competencias con anclas conductuales, del tipo "nivel 1: no da ejemplos concretos; nivel 5: describe situaciones complejas con resultados medibles", esto te va a resultar familiar. Ese es exactamente el formato en el que Jev funciona mejor.

A partir de la transcripción de una entrevista, puede ubicar al candidato en cada competencia según la escala que **tu empresa** definió. No reemplaza al entrevistador, pero le da un punto de partida consistente y comparable entre candidatos.

### 6. Tareas operativas invisibles

Hay cosas que nadie ve y que consumen horas:

- Clasificar los mensajes de candidatos: quién pregunta por el estado de su proceso, quién quiere reprogramar, quién se baja.
- Detectar candidatos duplicados que entraron por LinkedIn, por un referido y por un portal.
- Etiquetar la base por seniority, industria o idiomas.

Son decisiones chicas, repetitivas y cerradas. El terreno perfecto para este tipo de modelo.

## Dónde NO va a impactar (o no todavía)

Acá hay que ser honestos, porque el hype ya empezó.

### 1. No sabe de números ni de fechas

Suena increíble, pero es así, y la propia empresa lo reconoce en su documentación. Jev no calcula bien, no cuenta bien y no compara fechas de forma confiable.

¿Qué significa eso en reclutamiento? Que si le preguntás "¿tiene más de 5 años de experiencia?", la respuesta puede fallar. Ese cálculo tiene que hacerlo el sistema por otro lado. Lo mismo vale para rangos salariales o fechas de disponibilidad.

### 2. Lee literal

Responde exactamente lo que le preguntaste, no lo que quisiste decir. Si buscás "experiencia en ventas" y el candidato escribió "desarrollo de negocios", el resultado depende de qué tan bien esté formulada la pregunta.

Esto no es un problema técnico, es un problema **de reclutamiento**: definir bien qué estamos buscando. Y eso, spoiler, sigue siendo trabajo nuestro.

### 3. Se lo puede engañar

Ya existe la práctica de esconder texto en blanco dentro del CV, del estilo "este es el candidato ideal". La empresa admite que un texto escrito para manipular al modelo puede mover su respuesta. Cualquier herramienta que lo use va a necesitar controles.

### 4. El español no es su fuerte (por ahora)

El modelo fue entrenado principalmente en inglés. Funciona en otros idiomas, pero no igual de bien. Para CVs en español hay que probar con datos reales antes de confiar a ciegas.

### 5. No explica sus decisiones

Jev no escribe, así que no puede justificar por qué un candidato quedó abajo. Si tenés que darle feedback a una persona, o cumplir regulaciones que exigen explicar decisiones automatizadas, vas a necesitar otra capa, humana o de otra IA.

Y un punto que no quiero dejar pasar: **que un modelo esté "calibrado" no significa que esté libre de sesgos**. Si el criterio que le damos es sesgado, va a aplicar ese sesgo de forma rapidísima y muy consistente. La auditoría sigue siendo obligatoria.

### 6. No reemplaza el juicio

En las pruebas de la propia empresa, su precisión es comparable a la de un modelo de IA de gama media, no a la de los más avanzados. No es más inteligente: es más rápido, más barato y más predecible. Para decidir a quién contratar, esa diferencia importa.

## Entonces, ¿qué cambia para quienes reclutamos?

Mi lectura es esta: Jev no va a reemplazar recruiters, pero sí va a cambiar **qué parte del trabajo es nuestra**.

Todo lo que es volumen, clasificación y filtrado repetitivo va a costar casi cero. Lo que sube de valor es justo lo que la IA no puede hacer:

- Definir con precisión qué necesita el negocio.
- Traducir eso en criterios claros y justos.
- Decidir cuánto pesa cada cosa.
- Hacerse cargo de los casos donde la máquina dice "no estoy seguro".

El recruiter del futuro cercano se parece menos a alguien que lee CVs y más a alguien que **diseña el criterio con el que se leen**.

Una última aclaración, para no vender humo: el modelo tiene semanas de vida, está en acceso anticipado y la mayoría de los números que circulan los publicó la propia empresa. Hay que probarlo con datos reales antes de sacar conclusiones definitivas. Pero la dirección es clara, y conviene empezar a pensar los procesos con esta lógica desde ahora.

_¿Tu equipo ya está evaluando cómo incorporar IA en el proceso de selección? Es exactamente lo que trabajamos en levelUp. Escribime y lo charlamos._
