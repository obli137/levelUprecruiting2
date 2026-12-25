# levelUp

Design system del sitio de levelUp (hrlevel-up.com): reclutamiento tech para la era de la IA. Dirección clara en lavanda, violeta como color de marca, un acento teal/cian que sale del brillo del visor del logo, e ilustraciones 3D de la misma familia que el logo.

> Reemplaza a "levelUp Recruiting — guía de estilo del sitio" (fondo casi negro, acento lima). Esa guía describe una dirección que ya no se usa. El styleguide institucional en PDF (violeta #3D1E6D, amarillo #F4C542, Inter) sigue siendo otra pieza: de él se mantiene el violeta.

## A quién le hablamos

Hiring managers, CTOs y fundadores que necesitan ingenieros senior que ya trabajan con IA. Leen rápido y comparan agencias. En cinco segundos el sitio tiene que dejar claro qué roles cubrimos, por qué nuestros ingenieros están preparados para la era de la IA y cómo cobramos: cuando la persona empieza.

## Voz y contenido

- **Idioma:** inglés como versión principal (`/`), español como segunda (`/es/`). Selector "EN · ES" en el header; el idioma activo va en violet y el otro es un link.
- **Español con voseo:** "Pagás cuando empieza", "Escribinos por WhatsApp".
- **El modelo comercial es el gancho:** "Pay when they start." / "Pagás cuando empieza." Aparece en Precios, en el FAQ y en el cierre. No se publican porcentajes.
- **Recruiter-led, AI-powered.** La IA nos hace más rápidos; el criterio es del reclutador.
- **Sin anclaje geográfico.** No se habla de "LatAm → US" ni de zonas horarias en el mensaje principal.
- **Frases cortas con datos reales:** "15 years recruiting tech talent", "50,000 engineers in our network". Nunca se inventa una métrica.
- **Lo que falta confirmar va entre corchetes:** "[Client name]".
- **Sin exclamaciones ni superlativos vacíos** ("best", "world-class"). Sin emoji.
- **Botones en sentence case:** "Chat on WhatsApp". Links de tarjeta terminan en " →".
- **Eyebrows en MAYÚSCULAS** con 1.5px de espaciado: "HOW IT WORKS".

## Color

Un fondo claro y continuo (`bg`), con bandas `bg-alt` para dar ritmo y una sola banda fuerte en `violet` para Precios. El footer va en `ink`.

- **`violet` es la marca:** botón primario, banda de Precios, números de stats, "Up" del wordmark.
- **`teal` es el acento sobre fondos claros:** eyebrows, links y la segunda frase del titular del hero.
- **`cyan` solo sobre `violet` o `ink`.** Es el brillo del visor; sobre `bg` no se lee.
- **`brass` para los números de pasos.** `brass-light` es el latón de las ilustraciones y no se usa como texto.
- **Texto sobre claro:** `ink` títulos, `muted` bajadas, `subtle` metadatos. **Sobre violet:** `on-violet` títulos, `on-violet-muted` párrafos.
- Todos los pares listados pasan 4.5:1.

## Tipografía

- **Space Grotesk** (600–700) para títulos, números y wordmark, con tracking negativo.
- **Inter** (400–600) para todo lo demás.
- Ambas desde Google Fonts: `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap`.
- Los títulos escalan con `clamp()` para mobile (valores en cada estilo).

## Layout

- Contenedor `container` (1200px) centrado con gutter `space-8`. FAQ en `container-narrow` (880px).
- Secciones principales con `space-24` arriba y abajo; secundarias y hero con `space-18`.
- Grillas que se acomodan solas: roles con `repeat(auto-fit, minmax(240px, 1fr))`, pasos y servicios con filas flex que pasan a una columna en el celular.
- Bajo 1140px el menú del header pasa a una hamburguesa. En el celular quedan a la vista logo, botón de WhatsApp y hamburguesa; el selector de idioma va dentro del menú.

## Forma

- Esquinas redondeadas: botones `radius-md`, tarjetas `radius-card` a `radius-2xl`.
- Bordes de 1px en `line` en vez de sombras. El sitio no usa sombras.

## Ilustraciones 3D (grupo Illustrations)

La pieza distintiva del sistema. Son objetos de la misma familia que el logo: placas violetas con bordes biselados, latón y un borde de luz cian.

- **Dónde van:** hero (visor grande), los tres pasos de Cómo funciona (radar, escudo, credencial), la tarjeta de cierre (emblema) y los avatares de la TalentDex, que siguen al personaje del chat. No más de eso: íconos, datos y tarjetas quedan planos.
- **En vivo:** en el hero el visor es un objeto 3D que sigue el cursor, y Cómo funciona es una escena que avanza con el scroll: 50.000 puntos, 3 candidatos, 1 persona dentro del visor. Las ilustraciones quedan como versión sin movimiento.
- **Fondo:** todas se generan sobre `#F5F3F8` (= `bg`) y se colocan sobre `bg`, así no se ve el recuadro. Sobre `surface` (blanco) se apoyan en una tarjeta `bg`.
- **Formato:** WebP, menos de ~200 KB; todas salvo la del hero con `loading="lazy"`.
- **Para generar nuevas** (Gemini, con el logo adjunto), el estilo fijo es: *satin purple metal (#5F4C79 to #382E55), brushed brass (#A8875A), thin glowing cyan edge (#85D8E7), clean surfaces, minimal wear, soft studio lighting from top-left, subtle contact shadow, solid background #F5F3F8, single object, 3/4 front view, no text.*

## Marca

- **Logo (header):** `public/img/logo.svg`, 40px de alto, 28px en celular.
- **Wordmark (footer):** "level" en `ink` + "Up" en `violet` (en `cyan` sobre fondo oscuro), Space Grotesk 700.
- **Emblema:** el visor 3D. En tamaños menores a ~64px se pierde: falta una versión plana en vector para favicon, header y redes. El favicon actual es un recorte del emblema 3D (grupo Brand).

## Accesibilidad

Botones y links reales (`<a>`, `<button>`) de al menos 44px de alto. Cada imagen lleva `alt` en el idioma de la página. Los pares de color listados pasan 4.5:1.

## Componentes

Button · SectionHeader · Stat · RoleCard · ProcessStep · PricingItem · FaqItem. Cada uno tiene vista previa y guía en Components.
