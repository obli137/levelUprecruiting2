En la edición sobre 7 agentes para Recruiting hablé de qué agentes tiene sentido construir y para qué. Era una mirada de mapa: posibilidades, riesgos, preguntas para hacerse antes de automatizar.

Esta vez quiero contar algo más concreto: cómo es hoy mi propio proceso.

Si hago la cuenta honesta de una búsqueda, buena parte del tiempo no se va en conversar con clientes ni con candidatos. Se va en otra cosa. Releer las notas del relevamiento. Buscar cuál es la JD correcta entre mails y mensajes de Slack. Copiar perfiles al ATS. Acordarme quién respondió y quién no. Escribir devoluciones.

Es trabajo necesario. Pero no es donde un reclutador agrega más valor.

Hoy esa parte la hace mi equipo de bots en Grok Bot. Yo me quedo con lo otro.

Aclaración antes de arrancar: esto no es una reseña ni un aviso. Es cómo trabajo. Y hay una regla que atraviesa todo lo que sigue: **nada sale sin que yo lo revise**.

## Primero, ¿qué es Grok Bot?

Grok Bot me deja armar bots persistentes, cada uno con un nombre y **un solo trabajo**. Tienen memoria, así que no arranco de cero cada vez que les hablo, y pueden correr rutinas a horario aunque yo tenga la notebook cerrada.

Lo importante es que se conectan con las herramientas donde ya pasa mi trabajo: Granola (mi notetaker), el mail, Slack, WhatsApp y mi ATS. No los uso como un chat al que le pido cosas sueltas. Los uso como una capa operativa que trabaja sobre mi proceso real.

## Mi proceso, paso a paso

### 1. Del relevamiento de vacante a mi JD

Todo empieza en la llamada de relevamiento con el cliente. Ahí se define casi todo: qué necesita de verdad, qué es prioritario, qué es negociable y qué no.

Esa llamada la toma Granola. Yo me concentro en la conversación, no en anotar.

Después, Grok Bot lee las notas del relevamiento, busca la JD que corresponde en mi mail y en Slack, y arma **mi propia JD**: la que cruza lo que estaba escrito con lo que el cliente dijo en la llamada. Esa es la JD que cargo en mi ATS.

Como dije en otra edición, una búsqueda suele ganarse o perderse antes de publicarse. Por eso este paso me importa tanto. Si la base está torcida, todo lo que viene después también.

### 2. Sourcerer, mi mago

Con la vacante cargada, entra Sourcerer. Le digo "mi mago" porque es el que más trabajo silencioso me saca de encima.

Sourcerer busca perfiles en LinkedIn a partir de las prioridades que quedaron definidas en el relevamiento, más la JD y los CVs de referencia. Los perfiles que encajan los carga directamente en mi ATS, en la vacante correcta, y a cada uno le asigna un **% de match**.

Ese porcentaje lo uso para ordenar, no para decidir. Me dice por dónde empezar a mirar. No me dice a quién llamar.

### 3. A quién contacto: artesanal, a propósito

Acá freno la automatización.

Elegir a quién contactar es un paso que se podría automatizar o delegar sin demasiado esfuerzo. Lo sé. Y aun así prefiero hacerlo yo, a mano, de forma artesanal.

Reviso los perfiles que cargó Sourcerer y decido quién recibe un mensaje. Es el primer contacto con una persona que no me pidió nada, y quiero que ese momento tenga criterio humano detrás. Además, mirar perfiles con mis propios ojos me sigue enseñando cosas del mercado que un número no me muestra.

No todo lo que se puede automatizar conviene automatizarlo.

### 4. La entrevista y la presentación del candidato

Las entrevistas las hago yo, con mi notetaker. Eso me permite hacer lo que más me importa: estar presente. Escuchar, repreguntar, pasar de la entrevista al encuentro, en lugar de estar tipeando mientras la otra persona habla.

Después entra Recruiting Lead, otro de mis bots. Tiene acceso a las notas de la entrevista y prepara la presentación del candidato para el cliente cruzando esas notas con la JD.

Yo leo esa presentación, ajusto lo que haga falta (un matiz, un énfasis, algo que percibí en la conversación y no quedó en las notas) y recién ahí la envío. El borrador lo escribe el bot. La firma es mía.

### 5. Cada tarde, los estados al día

Uno de los problemas más comunes de cualquier ATS es que deja de reflejar la realidad. El candidato respondió por WhatsApp, el cliente dio feedback por Slack, alguien se bajó por mail… y el ATS sigue diciendo lo de hace una semana.

Para eso, todas las tardes un bot revisa mis canales de comunicación (Slack, mail y WhatsApp) y actualiza los estados de los candidatos en mi ATS. Este bot no tiene permiso de escritura, solo revisa.

Es la higiene de datos de la que hablé hace unos meses, pero sin depender de que yo me acuerde de hacerla un viernes a última hora.

### 6. Devoluciones con feedback de verdad

Ese mismo bot redacta los mails para los candidatos que no avanzan, con **feedback detallado sobre el motivo**. No el clásico "decidimos avanzar con otros perfiles", sino una devolución que explica por qué.

Yo reviso cada mail antes de que salga. Corrijo, suavizo o agrego lo que haga falta.

Esto, para mí, es de lo que más valor tiene en todo el proceso. La experiencia del candidato rara vez se rompe en un gran momento: se rompe en un feedback que no llega. Y cuando escribir una buena devolución deja de ser una tarea pesada, deja de haber excusas para no darla.

## Qué sigue siendo mío

Si lo miro de punta a punta, el reparto queda bastante claro.

Los bots hacen:

- Leer notas y armar la JD.
- Buscar y cargar perfiles con su % de match.
- Preparar presentaciones de candidatos.
- Mantener los estados al día.
- Redactar devoluciones.

Yo hago:

- La conversación de relevamiento con el cliente.
- La decisión de a quién contactar.
- Las entrevistas.
- La revisión final de cada presentación y de cada mail.
- La relación.

Ningún bot envía nada sin mi aprobación. No es desconfianza en la herramienta: es que la responsabilidad sobre lo que le llega a un cliente o a un candidato sigue siendo mía. Es lo mismo que decía sobre AI Fluency: delegar no es desentenderse.

Y una advertencia que repito siempre: esto funciona porque el proceso está ordenado. Si no tenés claro cómo es tu relevamiento, qué etapas tiene tu búsqueda o qué significa un buen candidato, un bot va a ejecutar rapidísimo… en la dirección equivocada. Volvemos al Paso 0.

## Qué cambia

No voy a tirar números. Lo que sí puedo contar es dónde se nota.

Se libera **mucho tiempo operativo manual**. Y ese tiempo no lo uso para hacer más de lo mismo: lo uso para tener más y mejores momentos cara a cara con clientes y candidatos.

Mejora la **experiencia del cliente**, que recibe presentaciones más completas y un proceso con estados al día.

Mejora la **experiencia del candidato**, que recibe respuestas y devoluciones con un motivo real.

Y mejora **mi propia experiencia**. Paso menos horas copiando y pegando, y más horas haciendo el trabajo por el que elegí esta profesión. Eso, en la práctica, también aumenta mi capacidad productiva: puedo sostener más búsquedas sin que baje la calidad de cada una.

## Si querés arrancar

- **Elegí un solo paso** de tu proceso que hoy sea puramente operativo. Las devoluciones o la actualización de estados son buenos candidatos.
- **Conectá al bot con donde ya trabajás**: tu notetaker, tu mail, tu ATS. Si todavía no tenés ATS, el que presentamos en la edición anterior, levelUp ATS, es gratuito y se maneja desde tu IA.
- **Todo en borrador**. Que el bot escriba y vos decidas.
- **Definí qué no vas a delegar**. En mi caso, a quién contacto. Cada uno tiene su paso artesanal.

## Para cerrar

Tener bots no me convierte en un mejor reclutador. Me deja más tiempo para serlo.

Lo que cambió no es cuánto trabajo hago, sino **qué parte del trabajo sigo haciendo yo**: la conversación, el criterio y la decisión.

La herramienta ejecuta. El criterio sigue siendo mío.

_Si querés armar un proceso así para tu equipo de Recruiting, es exactamente lo que trabajamos en levelUp. Escribime y lo charlamos._
