# Portfolio Meri · web estática

Web en HTML + CSS + un poco de JS, sin dependencias ni build. Se sube tal cual a cualquier hosting.

## Estructura
- `index.html` Home (con splash de logo la primera vez por sesión)
- `projects.html`, `about.html`, `contact.html`
- `projects/*.html` Casos de cada proyecto
- `assets/css/styles.css` Tokens + estilos (fuente de verdad): primitivos (`--purple`, `--fluor`…) → semánticos (`--color-*`, `--type-*`) → componentes.
- `assets/fonts/` Nunito Sans alojada en local (sin llamadas a Google, mejor para RGPD)
- `assets/img/` Imágenes optimizadas en WebP

## Ver en local
Usar `python3 -m http.server` dentro de la carpeta. Si se abre `index.html` directamente como archivo, el logo no lleva a la home, porque enlaza a la raíz del sitio.

## Subir a Hostalia (cuando tengas hosting)
1. Contratar un plan de hosting (vale el más básico, es una web estática).
2. En el panel, apuntar el dominio al hosting.
3. Subir **el contenido** de esta carpeta (no la carpeta en sí) a `public_html` / `httpdocs` por el gestor de archivos o FTP.
4. Activar el certificado SSL gratuito (Let's Encrypt) para tener https.

## Cambios 16/12/2026 (mejoras pre-lanzamiento)
- Contraste AA: `--color-heading` pasa a `--purple`; hover del botón primario = accent (fluor) con texto brand. Nuevos semánticos `--color-on-brand` y `--color-border-interactive`.
- Home: nuevo posicionamiento (Design Systems + investigando AI-ready) e intro de proyectos.
- Open Graph completo (dominio mariaprietopuga.com), canonical, sitemap.xml y robots.txt.
- Splash: GIF de 2 MB sustituido por WebP animado (~190 KB), misma animación.
- Erratas y botón "Show case" → "View case".
- Home: solo 3 proyectos destacados (DS, petUp, Spotify Party) + botón "View all projects". Projects mantiene los 8.
- Tipografía: nueva capa semántica fluida (`--type-display`, `--type-heading-l/m/s`, `--type-lead`, `--type-body`) que consumen todos los componentes. La escala primitiva `--text-*` se mantiene (botones). Texto de los casos limitado a 70ch.
- Texto corrido en Nunito Sans Regular (400); las entradillas siguen en Light.
- Header más bajo: token `--logo-height` (64px escritorio, 48px móvil), padding 24px; en móvil logo y menú en la misma fila.
- Cards de home: imagen 16:10 y padding 24px; hero min-height 440px. Projects: título visible + intro con los valores.
- Home a11y: avatar y splash decorativos, H1 con texto oculto, imágenes de cards sin lazy; categorías DS / UXER School / Concept.
- Projects: reutiliza el componente card de la home en dos grupos (Design Systems & Product / Branding, editorial & illustration). Eliminado el CSS de tiles; las imágenes tile-*.webp ya no se usan.
- Cards sin velo gris (hover = fondo fluor). Categorías y descripciones normalizadas.
- Hover del botón primario unificado: fill light-purple + texto dark-grey (tokens --color-brand-hover / --color-on-brand-hover); dentro de la card se activa con el hover de la card.
- About: bio nueva a partir del CV, mismo contenedor que Home/Projects, texto en --color-text, CV alojado en assets/docs/ con botón 'Download CV' + 'Get in touch'.
- Botones en mayúscula inicial (sin text-transform ni letter-spacing).
- About: composición A (presentación + foto, bio en 3 bloques Now / Exploring-Before / Beyond work).
- Contact: 'Let’s talk' + mensaje + email ofuscado (assets/js/email.js monta el mailto; la dirección no aparece completa en el HTML) + avatar.
- Botón: eliminado el tamaño L; Contact usa M.
- Limpieza: borradas imágenes y CSS sin uso (tiles, back-to-top, --color-overlay, --color-text-strong). Primitivos sin uso se mantienen. Figma deja de ser referencia: este código es la base.
- Casos (plantilla): H2/H3 en mayúscula inicial, ficha resumen .case__meta, Next en el orden de Projects, botones M. petUp reescrito (secciones, inglés, alts).
- Spotify Party reescrito: ficha, aviso de concepto, 5 pantallas clave (recortadas al marco), botones de prototipo con nombre distinto, alts.
- OITO: título OITO, ficha (freelance), secciones Social media / Video, textos y alts. Pendiente sección Identity (logo, paleta, tipografía).
- Fina Mantiñán: ficha, Kiosco Alfonso, secciones Catalogue / Exterior banner, alts. Revolta Swing se sustituirá por otro proyecto (no tocado).
- Fina: Fiera Gráfica (Trama), 2019. María Antonieta: ficha, Concept & moodboard / Final cover, alts.
- 22/12/2026 · Footer en iPhone: el fondo de `html` pasa a `--color-accent` al llegar al final de la página, para que no asome una franja blanca bajo el footer. `body` va sin fondo a propósito; el blanco lo ponen `.site-header` y `main`.

- 22/12/2026 · About: textos nuevos a partir del LinkedIn de María. Orden: How I think (ancho completo, `.about__block--wide`, tamaño lead) y rejilla 2×2 con Now / Exploring / Before / Beyond the screen. Sustituye a la composición en 3 bloques.
- 22/12/2026 · Logo: lleva directo a la home. La animación solo sale al entrar en la web (una vez por sesión); se probó lanzarla también desde el logo y se descartó.

## Guía de contenido de los casos
- Ficha (`.case__meta`), siempre los mismos 3 campos y en este orden:
  - **Context**: dónde o para quién (curso, freelance + cliente, empresa + cliente, reto).
  - **Role**: qué papel tuve (y equipo si no fue individual).
  - **Scope**: entregables.
- Nunca se muestra el año del proyecto.
- Categoría = la misma que en la card ("Disciplina · Matiz").
- H2/H3 en mayúscula inicial. Textos alt descriptivos (qué se ve, no el nombre del proyecto).
- Galerías con pie de foto: componente `.case__gallery` / `.case__gallery-item`.
- Iconos de la web (generados desde assets/img/avatar.svg): favicon.ico (16/32/48), assets/img/icon-192.png y apple-touch-icon.png (180, fondo completo light-purple porque iOS rellena las transparencias). Si cambia el avatar, hay que regenerarlos.
