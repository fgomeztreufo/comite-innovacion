---
proyecto: "SOHO.LAT: Design System 2026"
version: "2.0"
fecha: "2026-11-03"
reemplaza: "design.md (2026-08-18) y 3 MD/design-lima.md, design-teal.md, design-carbon.md (2026-09-04)"
fuente_de_verdad: >
  CSS del sitio entregado el 2026-09-07 (soho-web-entrega-2026-09-07-final-v2.zip,
  apps/web/site/css: base.css, theme-a-lima.css, theme-b-teal.css,
  theme-c-carbon.css). Si este documento y el CSS discrepan, manda el CSS y
  se corrige este documento.
par_de_contenidos: "claude/soho_contenidos_sitio_2026_v1.1.md"
idioma: "es"
---

# SOHO.lat · Design System 2026 (v2.0)

> **Business first, AI Driven.**
> Un solo sistema de componentes, tres pieles intercambiables: **A-Lima**, **B-Teal** y **C-Carbón**. La estructura HTML no cambia entre pieles; cambian los tokens y el tratamiento de cada componente.

---

## 00 · Cómo se usa este documento

El sitio se describe con dos MD que trabajan en pareja:

| MD | Qué define | Archivo |
|---|---|---|
| **Contenidos** | Qué dice cada página y qué tipo de bloque es cada parte (`<!-- component: ... -->`) | `soho_contenidos_sitio_2026_v1.1.md` |
| **Diseño** (este) | Cómo se ve cada tipo de bloque en cada piel: tokens, tipografía, componentes, reglas | `soho_design_system_2026_v2.md` |

El puente entre ambos es la **tabla de equivalencias de la sección 08**: cada `component:` del MD de contenidos corresponde a un atributo `data-block` en el HTML y a un set de clases CSS documentadas aquí.

Precedencia: **CSS del sitio > este MD > MD anteriores**. Los MD anteriores (`design.md` y los 3 de `3 MD/`) quedan como historial; tenían huecos y reglas que el sitio ya no cumple (ver sección 13).

---

## 01 · Arquitectura

### Archivos
- **`base.css`**: reglas compartidas sin tema (layout, sistema de hover, nav móvil, filter sheet, brands deck, formularios del canal de denuncias).
- **`theme-a-lima.css`**, **`theme-b-teal.css`**, **`theme-c-carbon.css`**: tokens (`:root`) y tratamiento de cada componente por piel.

### Selección de piel
- Atributo en `<html>`: `data-theme="a-lima" | "b-teal" | "c-carbon"`.
- Preferencia guardada en `localStorage` con la clave `soho-theme`. Nombres legacy aceptados: `a-stable` → `a-lima`, `b-beta` → `b-teal`, `c-nightly` → `c-carbon`.
- Un script inline síncrono en el `<head>` aplica la piel antes del primer pintado, para evitar el parpadeo a Lima (corrección C-008).
- El selector visible es el gadget **"Cambiar diseño"** (`#tplSel` / `#tplBtn`).

### Fuentes (una sola carga para las 3 pieles)
```html
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300;12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&family=IBM+Plex+Mono:wght@300;400;500;600;700&family=PT+Serif:ital,wght@0,300;0,400;1,300&family=Inter+Tight:wght@400;500;600&family=Inter:wght@500&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" rel="stylesheet"/>
```

---

## 02 · Principios comunes a las tres pieles

1. **Misma estructura, distinta piel.** Ningún cambio de diseño debe requerir tocar el HTML; si lo requiere, el cambio va a `base.css` y aplica a las tres.
2. **Bordes de 1px como material estructural.** Cards, grillas, inputs y botones se definen con borde, no con sombras suaves.
3. **Sin gradientes en superficies** y **sin sombras con blur**, salvo el glow de acento de C-Carbón (`--shadow-signal`), que es parte de su identidad.
4. **Acento como puntuación.** El color de acento de cada piel marca CTAs, tags, cifras y detalles; nunca es el fondo dominante de una página.
5. **Fotografía sin tratamiento**, a color original, en las tres pieles. Única excepción: portada de eventos pasados en escala de grises (`.evc.is-pasado .evc-photo{filter:grayscale(1)}`).
6. **Iconografía única:** Google Material Symbols Outlined, coloreada con `color`/`currentColor`. Sin otros sets ni SVG de stock (los logos de marca y de partners son la excepción).
7. **Tamaño mínimo de texto: 12px** en todo el sitio (corrección de accesibilidad de C-004).
8. **Contraste WCAG AA** como piso para todo texto (4.5:1, o 3:1 en texto grande) y 3:1 para bordes y elementos gráficos con significado. Ver sección 11.
9. **Hover por tokens.** Ningún `:hover` usa un hex suelto ni el acento directo: siempre un token de la familia de hover (sección 05).

---

## 03 · Tokens por piel

### 3.1 Color

| Rol | A-Lima | B-Teal | C-Carbón |
|---|---|---|---|
| Fondo de página | `#FFFFFF` | `#FFFFFF` (`--color-bone-paper`) | `#060606` (`--color-carbon`) |
| Fondo alterno de sección (`.sec--alt`) | `#F6F5F2` (`--bg2`) | `#F7F7F5` | `#1F1F1F` (`--color-onyx`) |
| Superficie de card | `#FFFFFF` | `#FFFFFF` | `#1F1F1F` (`--color-onyx`) |
| Panel / hover neutro | `#EEEDE8` (`--bg3`) | `#F0F0EE` (`--bg3`) | `#313131` (`--color-iron`) |
| Texto de cuerpo | `#0D0D0D` (`--text`) | `#000000` | `#E5E5E5` (`--color-bone`) |
| Títulos | `#000000` | `#000000` | `#FFFFFF` (`--color-chalk`) |
| Texto secundario | `rgba(13,13,13,.62)` (`--muted`) | `#717476` (`--color-slate`), `#6B6B6B` (`--color-smoke`) | `#C5C5C5` (`--color-pearl`), `#8A8A8A` (`--muted`) |
| Labels mono | `#000000` | `#000000` | `#FFFFFF` (`--color-ash`) |
| Borde estructural | `#000000` (`--ink`) | `#278877` (`--color-ash-rule`) y `#000000` | `#7A7A7A` (`--color-graphite`) |
| Línea suave | `rgba(0,0,0,.12)` (`--line`) | `#278877` (`--line`) | `#7A7A7A` (`--line`) |
| Borde de input | `#000000` | `#C8CACD` (`--color-fog-border`) | `#7A7A7A` |
| **Acento** (`--accent`) | `#BFF800` lima | `#45CDB5` teal (`--color-parchment`) | `#9E78F7` violeta (`--color-signal`) |
| Acento hover (`--g2`) | `#D4FF1A` | `#5FE0C7` | `#A987F8` |
| Tinte de acento (`--g3`) | `rgba(191,248,0,.18)` | `rgba(69,205,181,.22)` | `rgba(158,120,247,.10)` |
| Acento oscuro / detalle | `#A6E000` (`--gx`) | `#0D8F7A` (barra `/` de títulos, borde de nav) | `#473670` (`--accent-dim`) |
| Link suelto | hereda texto | hereda texto | `#BCD4FF` (`--color-link`) |
| Alternos editoriales | `--pink #FF2D78`, `--yellow #F5FF00`, `--cyan #0047FF` | (no usa) | (no usa) |

Nota de nomenclatura: Lima y Teal comparten nombres de variables (`--g`, `--g2`, `--g3`, `--ink`, `--bg`). Carbón usa su propia paleta nombrada (`--color-void`, `--color-carbon`, `--color-onyx`, `--color-iron`, `--color-graphite`, `--color-signal`, etc.) y en esa piel **`--ink` es blanco**: los bordes se toman de `--color-graphite`, no de `--ink`.

### 3.2 Forma, layout y motion

| Token | A-Lima | B-Teal | C-Carbón |
|---|---|---|---|
| Radio general (`--radius`) | `0px` | `0px` | `4px` |
| Radio de botones | `0px` (cuadrados) | `9999px` píldora (`--r-pill`) | `4px` (`--r-button`) |
| Radio de chips y tags | chips `0`; tags (`.stag`, `.ctag`, `.jbadge`) `20px` | `4px` | tags `20px` |
| Alto de nav (`--nav-height`) | `96px` | `72px` | `52px` |
| Contenedor (`--cont`) | `1280px` | `1280px` | `1280px` |
| Easing (`--ease`) | `cubic-bezier(.16,1,.3,1)` | igual | igual |
| Glow | (no usa) | (no usa) | `--shadow-signal: rgba(158,120,247,.45) 0 0 8px 0` |

---

## 04 · Tipografía por piel

### 4.1 Familias

| Rol | A-Lima | B-Teal | C-Carbón |
|---|---|---|---|
| Display (títulos) | Bricolage Grotesque | Bricolage Grotesque (900) | PT Serif (300, cursiva en énfasis) |
| Cuerpo | Bricolage Grotesque | Inter (500) | Inter Tight |
| Mono (labels, tags, meta) | IBM Plex Mono | IBM Plex Mono | JetBrains Mono |

### 4.2 Escala

| Elemento | A-Lima | B-Teal | C-Carbón |
|---|---|---|---|
| Hero H1 (`.hero-main h1`) | `clamp(46px,6.2vw,92px)` · 700 · `-.05em` · lh `.92` | `clamp(36px,5.6vw,64px)` · 900 · `-.04em` · lh `.94` | `clamp(38px,5.8vw,70px)` · 300 · `-.035em` · lh `.94` |
| Título de sección grande (`.sh1`) | `clamp(42px,6vw,84px)` · 700 | `clamp(42px,6vw,84px)` · 900 | `clamp(36px,5.5vw,64px)` · 300 |
| Título de sección (`.sh2`) | `clamp(30px,3.6vw,52px)` · 700 | `clamp(30px,3.6vw,52px)` · 900 | `clamp(30px,4vw,49px)` · 300 |
| Párrafo lead (`.sp`) | 18px · 300 · lh 1.55 | 16px · 500 · `--color-slate` | 14px · `--color-bone` |
| Eyebrow (`.slabel`) | mono 12px · `.04em` · con guion de 22px | 12px · `.04em` | mono 12px · `.06em` · MAYÚSCULAS · `--color-ash` |
| Cifra KPI (`.hstat-n`) | `clamp(36px,4vw,56px)` · 700 | `clamp(32px,4vw,54px)` · 900 | 40px · 300 |
| Label KPI (`.hstat-l`) | mono 12px · `--muted` | 12px · `--color-smoke` | mono 12px · MAYÚSCULAS |
| Título de card de caso (`.cfc h3`) | 22px · 700 | 19px · 500 | 22px · 300 |
| Cifra de caso (`.cfc-r-n`) | 34px · 700 | 28px · 900 | 30px · 300 · violeta |
| Cita (`.svc-quote`) | `clamp(22px,2.4vw,30px)` · 300 | `clamp(19px,2.2vw,25px)` · 500 | 19px · 300 · cursiva · violeta |
| Nav links (`.nlinks a`) | mono 12px | 13px · `#333` | 12px · 500 · `.12em` · MAYÚSCULAS |

### 4.3 Énfasis dentro de títulos (`<em>`)
El copy marca con `<em>` la segunda parte de un título ("Conversaciones que mueven *la aguja.*"). Cada piel la trata distinto:

| Piel | Tratamiento |
|---|---|
| A-Lima | `font-style:normal; font-weight:300` + barra `/` en lima antes del énfasis (`::before`, peso 700) |
| B-Teal | `font-weight:500` + barra `/` en `#0D8F7A` (peso 900). Sobre la banda CTA oscura, el énfasis va en blanco |
| C-Carbón | cursiva PT Serif 300 en violeta `--color-signal`, **sin barra** |

---

## 05 · Sistema de hover

Cada piel define estos tokens; todos los `:hover` del sitio leen de ellos.

| Familia | Token | Para qué | A-Lima | B-Teal | C-Carbón |
|---|---|---|---|---|---|
| Relleno | `--hover-fill` | Botones sólidos (`.btn-g`, `.nbtn`, `.fsub`) | `#D4FF1A` | `#5FE0C7` | `#A987F8` + glow |
| Anillo | `--hover-ring` | Contorno que engrosa el borde de 1px a 2px (`box-shadow:0 0 0 1px`) | `#000` | `#000` | `#9E78F7` |
| Tinte | `--hover-tint` | Cards y filas **clickeables** (`.svc-card`, `.vc`, `.evc`, `.ind-row`) | `rgba(191,248,0,.18)` | `rgba(69,205,181,.22)` | `#313131` |
| Superficie | `--hover-surface` | Bloques **informativos no clickeables** (`.cfc` sin link, `.case-detail`) | `#F6F5F2` | `#EBFAF7` | `#313131` |
| Línea | `--hover-line` | Barra de acento que aparece arriba de la card | `#BFF800` | `#45CDB5` | `#9E78F7` |
| Texto | `--hover-text` | Links de texto | `#BFF800` | `#45CDB5` | `#9E78F7` |

Reglas de oro:
1. **Tinte = "esto se puede clickear". Superficie = "esto solo reacciona".** No usar el tinte de acento en algo que no navega.
2. El hover nunca desplaza el elemento ni agrega blur.

---

## 06 · Botones

| Clase | Uso | A-Lima | B-Teal | C-Carbón |
|---|---|---|---|---|
| `.btn-g` | CTA principal | Mono 13px/500 · fondo lima · texto negro · borde negro · cuadrado | 13px/500 · fondo teal · texto negro · borde negro · píldora | Mono 13px/700 · fondo violeta · texto blanco · radio 4px |
| `.btn-g:hover` | | `--hover-fill` + anillo negro | `--hover-fill` | `--hover-fill` + glow violeta |
| `.btn-o` | CTA secundario | fondo blanco · borde negro | fondo blanco · borde negro · píldora | transparente · borde `#525252` · texto blanco |
| `.btn-o:hover` | | fondo lima + anillo negro | fondo teal | borde y texto violeta |
| `.nbtn` | CTA del nav ("Contáctanos") | Mono 12px · fondo lima | 13px · contorno negro · píldora · sin relleno | fondo violeta · texto blanco · 700 |
| `.fsub` | Envío de formularios (ancho completo) | Mono 14px · fondo lima | 13px · fondo teal · píldora | Mono 14px/700 · fondo violeta · texto blanco |
| `.btn-fill` | Variante de `.btn-g` usada en algunos bloques | igual a `.btn-g` | igual a `.btn-g` | 14px/700 · `.04em` |
| `.chip` | Filtros y atajos | Mono 12px · fondo blanco · borde negro · cuadrado; hover fondo lima | 12px · borde negro · radio 4px; hover fondo teal | fondo onyx · borde iron; hover borde y texto violeta |

Agrupación: `.btns{display:flex;gap:12px;flex-wrap:wrap}`.

---

## 07 · Layout, secciones y responsive

### Secciones
| Clase | A-Lima | B-Teal | C-Carbón |
|---|---|---|---|
| `.sec` | padding `100px 0` · fondo blanco | padding `56px 0` · fondo blanco | padding `100px 0` · fondo carbón |
| `.sec--alt` | `#F6F5F2` | `#F7F7F5` | `#1F1F1F` |
| Separación entre secciones | solo por cambio de fondo | solo por cambio de fondo (se eliminó la línea fina, C-004) | solo por cambio de fondo |

Utilidades compartidas: `.container` (máx. 1280px, padding lateral 48px; 24px en móvil), `.lead-wrap` (ancho de lectura de titulares), `.row` / `.row-mid` / `.col`, márgenes `.mt16`, `.mt24`, `.mt40`, `.mb24`, `.mb40`, y `.reveal` → `.reveal.vis` (aparición al hacer scroll: opacidad 0 y `translateY(26px)` a estado normal).

Ritmo recomendado: alternar `.sec` y `.sec--alt` de forma explícita en el HTML (no con `nth-of-type`), para que reordenar secciones no rompa el ritmo.

### Navegación
- **Desktop:** nav fija. Lima: blanco 92% con blur, línea negra inferior, 96px. Teal: teal al 85% con blur y borde `#0D8F7A`, 72px. Carbón: negro sólido con borde graphite, 52px.
- **Móvil (≤768px):** botón hamburguesa `#navBurger` (`.nav-burger`, 40×40) que abre `.nlinks` como panel; el logo pasa a la versión compacta sin tagline (`.brand-svg-compact`). Cierra con clic en link, clic afuera, Escape o al volver a desktop (C-010).
- **Ítems:** Inicio · Servicios · IA Lab · Eventos · Sobre Soho · CTA "Contáctanos".

### Breakpoints en uso
`1024px` (grillas de 3 a 2 o 1 columna), `900px`, `768px` (nav móvil, filtros en bottom sheet, padding 24px), `640px`, `600px` (casi todo a 1 columna). Hay además cortes puntuales en 980, 960, 820 y 800px dentro de componentes específicos.

### Filtros en móvil (`.filter-sheet`)
En desktop es invisible como contenedor (`display:contents`). Bajo 768px se convierte en panel inferior fijo (máx. 65vh, esquinas superiores de 20px) que se abre con el botón "Filtros" (`.filter-trigger-btn`, ícono `tune`). Se usa en Blog, Eventos, Carreras y Casos de éxito.

---

## 08 · Equivalencias: componente del MD de contenidos → HTML → clases

Esta tabla conecta el `<!-- component: ... -->` del MD de contenidos con el `data-block` del HTML y las clases que lo dibujan.

| `component:` (contenidos) | `data-block` (HTML) | Clases principales | Sección |
|---|---|---|---|
| `hero` | `hero` | `.sh1` / `.sh2`, `.lead-wrap`, `.sp`, `.slabel`, `.svc-tags` + `.stag`, `.back-link`, `.svc-quote` | 9.1 |
| `hero_slider` | `kpis` (dentro de `#pg-home`) | `.hero`, `.hero-slider`, `.hero-slides`, `.hero-slide`, `.hero-arrow-prev/-next`, `.hero-main`, `.hero-lead`, `.hero-btns` | 9.2 |
| `kpis` | `kpis` | `.hero-stats` + `.hstat` (`.hstat-n`, `.hstat-l`), `.src-note`; en paquetes SDLC: `.sdlc-stat` | 9.3 |
| `value_prop` | `value_prop` | `.case-detail` (`.cd-row`, `.cd-k`, `.cd-v`), `.sp` | 9.4 |
| `tabs` | `value_prop` | `.vert-tab` (`.vert-tab-n`, `-ico`, `-ttl`, `-sub`), `.vert-panel`, `.vert-pt` (`-k`, `-v`), `.vert-ai` | 9.5 |
| `cards` | `cards` | `.svc-card`, `.vc` en `.valor-grid`, `.ia-svc` en `.ia-svc-grid(-4)`, `.ia-use` + `.iuc`, `.mc` en `.mc-grid`, `.squad-card` | 9.6 |
| `case_strip` / `case_card` | `case_card` | `.cfc` en `.cfc-grid` (`.cfc-img.cfc-logo`, `.cfc-body`, `.cfc-meta`, `.cfc-desc`, `.cfc-results`, `.cfc-r-n`, `.cfc-r-l`, `.ctag`) | 9.7 |
| `logos` | `logos` | `.brands-deck` + `.bd-logo` (`.bd-lg`, `.bd-sm`), `.logo-item`, `.svc-logo-slot` | 9.8 |
| `steps` | `steps` | `.steps` + `.step` (`.num`), `.vert-ai`; en SDLC: `.sdlc-flow`, `.sdlc-pipeline`, `.sdlc-stage` | 9.9 |
| `table` | `value_prop` | `.mc-grid` + `.mc` (`.mc-meta`), `.para-grid`, `.cd-row` | 9.10 |
| `quote` | `quote` | `.svc-quote`, `.trust-strip`, `.trust-src`, `.insight-card` | 9.11 |
| `events` | `value_prop` | `.evc-grid` + `.evc` (`.evc-cover`, `.evc-photo`, `.evc-body`, `.evc-more`), `.ev-home-head`, `.ev-home-more`, `.evchip`, `.evc-empty` | 9.12 |
| `faq` | `faq` | `.faq-list` + `.faq-item` (`.faq-q`, `.faq-ico`, `.faq-a`); vacantes: `.job-row`, `.jbadge`, `.jarr` | 9.13 |
| `cta` | `cta` | `.cta-s`, `.btns`, `.btn-g`, `.btn-o`, `.cta-social` | 9.14 |
| `form` | `form` | `.cform`, `.fg`, `.frow2`, `.ferr`, `.fsub`, `.cdet` (`.cdet-ico`, `.cdet-k`, `.cdet-v`); denuncias: `.dr-wrap`, `.dr-section`, `.dr-q`, `.dr-req`, `.dr-cond`, `.opt-list`, `.opt-row` | 9.15 |
| `quiz` | `form` | `.quiz-panel`, `.quiz-q`, `.qform-field`, `.opt-list`, `.opt-row`, `.quiz-actions` | 9.16 |
| (página de texto legal) | `article` | `.cp-doc`, `.case-detail` | 9.17 |

Nota: `hero_slider`, `tabs`, `table` y `events` no tienen `data-block` propio en el HTML (reutilizan `kpis` o `value_prop`). Si el sitio se regenera desde los MD, conviene agregar esos cuatro valores de `data-block` para que la equivalencia sea uno a uno.

---

## 09 · Componentes

### 9.1 Hero de página interior
Eyebrow (`.slabel`, con link de vuelta `.back-link` en subpáginas), título `.sh1`, bajada `.sp`, y opcionalmente tags `.svc-tags` (`.stag`) o cita `.svc-quote`. Sin botones bajo el hero en las páginas de servicio, IA Squad y Agentes SDLC (decisiones C-001, C-002 y C-007).

### 9.2 Hero rotativo (Home)
`.hero-slider` con 3 diapositivas (`.hero-slide`, la activa con `.is-active`), flechas `.hero-arrow-prev` / `.hero-arrow-next` y debajo la franja de KPIs `.hero-stats`. Título `.hero-main h1` (ver escala en 4.2), bajada `.hero-lead`, botones `.hero-btns` (`.btn-g` + `.btn-o`).

### 9.3 KPIs (`.hero-stats`)
Grilla de 3 columnas con marco de 1px (2 columnas bajo 1024px), cada `.hstat` con cifra `.hstat-n` y label `.hstat-l`. Borde: negro en Lima, `#278877` en Teal, graphite en Carbón. Fuente de datos opcional bajo la grilla en `.src-note` (12px). El borde derecho se controla con `:nth-child(3n)` para que la tercera columna no duplique borde.

### 9.4 Bloque de detalle (`.case-detail`)
Bloque informativo con marco de 1px, padding ~36px, fondo de card. Filas `.cd-row` con clave `.cd-k` (mono) y valor `.cd-v`. Usado en "Objetivo principal / Duración / Modalidad" de cada servicio. Hover: familia **Superficie**.

### 9.5 Pestañas verticales (`.vert-tab`)
Lista de pestañas a la izquierda (número `.vert-tab-n`, ícono, título `.vert-tab-ttl`, subtítulo `.vert-tab-sub`; la activa con `.active`) y panel a la derecha (`.vert-panel`) con eyebrow, título, lead, bloque "IA en el flujo" (`.vert-ai`) y ficha de datos `.vert-pt` (pares `.vert-pt-k` / `.vert-pt-v`). Se usa en las 3 verticales de Home y en las fichas de agentes de `/ia/agentes-sdlc/`. Fondo del bloque `.vert-ai`: `--bg2` en Lima, `#F7F7F5` en Teal, onyx en Carbón.

### 9.6 Cards
- **`.svc-card`** (grilla de servicios): marco con divisiones internas compartidas, número mono `.svc-n`, ícono 48px, título, texto, tags y flecha `.svc-arr` que aparece en hover. Hover: Tinte + barra de acento (`--hover-line`).
- **`.vc`** en `.valor-grid` (diferenciales, "Por qué Soho"): 3 columnas con divisiones, ícono `.vc-ico`. Hover: Tinte + barra superior de 4px que se despliega (`scaleX 0→1`).
- **`.ia-svc`** en `.ia-svc-grid` / `.ia-svc-grid-4`: mini-servicios con ícono 40px (capacidades de IA Lab, productos de Soho Studio).
- **`.ia-use` + `.iuc`**: bloque de casos de uso con marco; cada `.iuc` lleva ícono, cuerpo y métrica (`.iuc-metric`, línea "→ resultado"). Variantes locales para grupos impares en Soho Studio (`.ia-use--solo`, `.ia-use--n2`).
- **`.mc`** en `.mc-grid`: tarjeta modular plana (modelo de servicio de Ciberseguridad, paradigmas de Agentes SDLC). Variante `.is-surface` para bloques no clickeables. Sigue en uso, aunque `design.md` la daba por muerta.
- **`.squad-card`** (`/ia-squad/`): encabezado con ícono y categoría (`.sq-cat`), descripción, lista con checks (`.sq-list`, `.sq-check`), stack (`.sq-stack`) y pie con botón. Variantes de color de categoría `.is-lime`, `.is-cyan`, `.is-pink`.

### 9.7 Card de caso de éxito (`.cfc`)
Única card de caso del sitio (en `/casos-de-exito/`, en servicios, industrias, IA Lab y Sobre). Grilla `.cfc-grid` de 3 columnas con `gap:28px` (2 columnas bajo 1024px, 1 en móvil).

Estructura: logo del cliente sobre fondo blanco fijo (`.cfc-img.cfc-logo`, 200px de alto en Lima y Carbón, 180px en Teal; logo máx. 200×34px, a color, sin marco `.media`) → cuerpo `.cfc-body` con meta cliente·país (`.cfc-meta`), título, descripción, resultados (`.cfc-r-n` + `.cfc-r-l`) y tag de rubro (`.ctag`).

| | A-Lima | B-Teal | C-Carbón |
|---|---|---|---|
| Borde | 1px negro | 1px negro | 1px graphite |
| Fondo | blanco | blanco | onyx |
| Cifras | negro 700 | negro 900 | violeta 300 |
| Hover | Superficie (`--hover-surface`) | Superficie | Superficie |

Cambio respecto de `design.md`: la sombra dura de 6px y la barra de acento sobre el borde superior **ya no existen** en el CSS final. La card es plana y su único hover es el cambio de fondo de la familia Superficie.

### 9.8 Logos
- **`.brands-deck`** (partners en Home): fila horizontal de logos a 30px de alto, monocromo con `filter:brightness(0)` (en Carbón, `invert(1)` para blanco), opacidad .7 a 1 en hover. Ajuste de peso visual por logo con `.bd-lg` (+20%) y `.bd-sm` (-10%). Orden alfabético. Assets en `/images/partners/`.
- **`.logo-item`** (aliados tecnológicos) y **`.svc-logo-slot`** (las tres capas de Ciberseguridad, 30px de alto).

### 9.9 Pasos
- **`.steps` + `.step`** con número `.num`; puede incluir bloque `.vert-ai` ("IA en el flujo") por paso (Staffing).
- **Flujo SDLC** (`.sdlc-flow`, `.sdlc-pipeline`, `.sdlc-stage` con ícono `.sdlc-stage-ico`, estadísticas `.sdlc-stat` / `.sdlc-stat-n` / `.sdlc-stat-l` en `.sdlc-stats-row`, CTA en `.sdlc-cta-row` alineado a la izquierda). Reemplaza al antiguo `.sdlc-bundle` de `design.md`, que ya no está en el HTML.

### 9.10 Tabla comparativa
Las tablas del MD de contenidos (paradigmas de IA, resumen de los 4 agentes) se dibujan como grilla de `.mc` (`.mc-grid` / `.para-grid`) con pares clave-valor `.cd-row`, no como `<table>`. En móvil cada columna pasa a ser una card apilada.

### 9.11 Citas
- **`.svc-quote`**: cita grande en display (ver escala 4.2). Firma en `.trust-src` (mono).
- **`.trust-strip`**: franja con marco de 1px y padding ~44px.
- **`.insight-card`** con ícono `.insight-ico`: nota destacada dentro de un bloque (Agentes SDLC).

### 9.12 Eventos (`.evc`)
Grilla `.evc-grid` de 3 columnas con `gap:28px` (cada card con su propio borde, sin compartir bordes). Portada `.evc-cover` 16/10 con foto a color si el evento es próximo; en escala de grises si es pasado (`.evc.is-pasado`). Cuerpo con tags (`.evchip`), meta y `.evc-more`. Al hacer clic abre un modal con Fecha, Horario, Relator, Ubicación, Formato y "Registrarme en el evento". En Home, el botón "Ver todos los eventos" (`.ev-home-more`) va debajo de la grilla. Estado vacío de filtros: `.evc-empty` con botón que lleva al formulario "Propón el tema". Hover: Tinte.

### 9.13 FAQ y vacantes
- **`.faq-item`**: pregunta `.faq-q` con ícono `.faq-ico` (26px, Material Symbols `add`; al abrir rota 45° y se tiñe de acento) y respuesta `.faq-a` (alto máx. 280px abierta).
- **`.job-row`**: fila de vacante con badges `.jbadge` (modalidad, ubicación) y flecha diagonal `.jarr`; hover desplaza el padding y aplica Tinte.

### 9.14 CTA de cierre (`.cta-s`)
| A-Lima | B-Teal | C-Carbón |
|---|---|---|
| Banda con tinte lima `--g3`, borde superior negro, padding 120px, centrada | Banda oscura `#1B1B1C` sin borde, padding 64px, texto y énfasis en blanco | Tinte violeta `rgba(158,120,247,.06)`, borde superior graphite, padding 100px |

### 9.15 Formularios
- **`.cform`**: marco de 1px, padding 32 a 36px, fondo de card.
- **`.fg`**: label (mono en Lima) + input/select/textarea. Lima: borde negro, foco con tinte lima + anillo de 1px. Teal: borde `#C8CACD`, foco con borde teal + anillo teal. Carbón: fondo carbón, borde graphite, radio 4px, foco con borde violeta + glow.
- Campos obligatorios marcados con asterisco (C-004). Errores en `.ferr`. Campos en pareja con `.frow2`.
- **Datos de contacto** (`.cdet`): ícono en caja (`.cdet-ico`), clave `.cdet-k`, valor `.cdet-v`.
- **Canal de denuncias** (`.dr-*`): secciones por pregunta (`.dr-section`, `.dr-q`, `.dr-req`), bloques condicionales (`.dr-cond`) y opciones como botones (`.opt-list`, `.opt-row`). Estilos en `base.css`.

### 9.16 Quiz por pasos (Staffing)
Panel `.quiz-panel` con una pregunta por paso (`.quiz-q`, contador "PASO n / 6"), opciones como botones (`.opt-list` / `.opt-row`), campos `.qform-field` y navegación `.quiz-actions` (`.quiz-actions--right` para "Continuar").

### 9.17 Documento legal (`.cp-doc`)
Texto largo de Compliance: títulos numerados, párrafos y listas con el ancho de lectura del contenedor; bloque de control de versiones en `.case-detail`.

### 9.18 Agente de voz y elementos fijos
- **Orbe de voz** ("agente soho", "Toca para hablar"): círculo de acento con barras de ecualizador animadas y anillos concéntricos; estados `idle`, `speaking`, `listening`, `thinking`.
- **Botón volver arriba** (`#stBtn`, ícono `arrow_upward`): fijo abajo a la derecha, aparece al hacer scroll.
- **Gadget "Cambiar diseño"** (`#tplSel`): selector de las tres pieles con descripción de cada una.

---

## 10 · Marca e imágenes

- **Logo:** lockup horizontal oficial (wordmark `soho` + badge "30 AÑOS" + tagline "Business first, AI Driven."), arriba a la izquierda del nav. En móvil, versión compacta sin tagline. No estirar, no separar el wordmark del badge, no recolorear con el acento, no ubicar sobre fondos de bajo contraste.
- **Fotografía:** marco `.media` (borde 1px, fondo de panel, regla de acento de 3px `.media-rule` y etiqueta índice mono `.media-label` opcional, formato `01 / evento`). Proporciones: card de evento 16/10, insight 16/9, foto de Sobre 3/4, equipo 1/1.
- **Logos de clientes:** a color, sobre blanco, solo en `.cfc-logo`. **Logos de partners:** monocromo en `.brands-deck`.

---

## 11 · Accesibilidad y contraste (verificado 2026-11-03)

Ratios calculados con la fórmula WCAG 2.x sobre los valores del CSS final.

| Piel | Par | Ratio | Resultado |
|---|---|---|---|
| A-Lima | Texto `#0D0D0D` / blanco | 19.4:1 | AA |
| A-Lima | `--muted` / blanco · / `#F6F5F2` | 5.5:1 · 5.3:1 | AA |
| A-Lima | Negro / lima `#BFF800` (botones) | 16.6:1 | AA |
| A-Lima | `--muted2` (`rgba(13,13,13,.38)`) / blanco | 2.5:1 | **Falla**: hoy solo se usa en placeholders de inputs y en un ícono de relleno; no usarlo para texto real |
| A-Lima | Lima `#BFF800` / blanco | 1.3:1 | Solo decorativo: la barra `/` de los títulos acompaña un texto que ya es legible. Nunca usar lima como color de texto o de borde con significado sobre blanco |
| B-Teal | Negro / teal `#45CDB5` (botones, nav) | 10.7:1 | AA |
| B-Teal | `--color-slate` `#717476` / blanco (lead) | 4.7:1 | AA (justo) |
| B-Teal | `--color-smoke` `#6B6B6B` / blanco (labels) | 5.3:1 | AA |
| B-Teal | `#333` / nav teal 85% | 7.0:1 | AA |
| B-Teal | Blanco / `#1B1B1C` (CTA) | 17.2:1 | AA |
| B-Teal | Barra `/` `#0D8F7A` · borde `#278877` / blanco | 4.0:1 · 4.3:1 | OK como gráfico (3:1) |
| C-Carbón | `#E5E5E5` / `#060606` (cuerpo) | 16.1:1 | AA |
| C-Carbón | `#C5C5C5` / onyx (párrafo en cards) | 9.6:1 | AA |
| C-Carbón | `#8A8A8A` / onyx | 4.8:1 | AA (justo) |
| C-Carbón | Violeta `#9E78F7` / onyx · / carbón (cifras, tags) | 5.1:1 · 6.3:1 | AA |
| C-Carbón | Link `#BCD4FF` / carbón | 13.5:1 | AA |
| C-Carbón | **Blanco / violeta `#9E78F7` (texto de `.btn-g`, `.nbtn`, `.fsub`)** | **3.2:1** | **Falla AA** para texto de 12 a 14px (solo pasaría en texto grande) |
| C-Carbón | **Blanco / `#A987F8` (botón en hover)** | **2.8:1** | **Falla** |

### Pendiente de decisión: botones de C-Carbón
El texto blanco sobre violeta fue una decisión explícita (C-004, 2026-09-02), pero no cumple AA en los tamaños usados. Opciones:

| Opción | Cambio | Ratio |
|---|---|---|
| A | Mantener el violeta `#9E78F7` y pasar el texto del botón a negro | 6.5:1 (hover `#A987F8`: 7.5:1) |
| B | Mantener texto blanco y oscurecer solo el relleno del botón a `#7450D8` (hover `#6D48D0`); el violeta `#9E78F7` sigue como acento de texto sobre fondo oscuro | 5.4:1 (hover 6.0:1) |

Mientras no se decida, cualquier botón nuevo en Carbón debe usar una de estas dos combinaciones, no la actual.

### Otras reglas
- Mínimo 12px para cualquier texto, incluidos labels mono.
- Foco visible en todos los controles (anillo o borde de acento según la piel).
- `prefers-reduced-motion: reduce` desactiva las animaciones de aparición (definido en `base.css`).
- Íconos decorativos con `aria-hidden`; botones solo-ícono con `aria-label`.

---

## 12 · Reglas y usos prohibidos

**Sí**
- Cambiar la apariencia solo desde tokens o desde el `theme-*.css` de la piel; la estructura HTML es una sola.
- Bordes de 1px como estructura; hover por tokens (sección 05).
- Acento como puntuación; separación de secciones por cambio de fondo.
- Fotos a color sin filtro (excepción: eventos pasados en gris).
- Material Symbols Outlined como único set de íconos.
- Verificar contraste AA de todo par texto/fondo nuevo, en las tres pieles.

**No**
- Gradientes en superficies ni sombras con blur (salvo el glow de Carbón).
- Sombra dura desplazada en hover o en cards (la de `.cfc` fue retirada).
- Acento como fondo de página o de secciones grandes.
- Hex sueltos en `:hover`.
- Radios fuera de lo definido por piel: Lima cuadrado (salvo tags de 20px), Teal botones píldora y chips 4px, Carbón 4px.
- Mezclar familias tipográficas fuera de las de cada piel.
- Filtros, duotonos, lavados o grano sobre fotografías.
- Rayas (guion largo) en la copy en español: usar comas, puntos, dos puntos o paréntesis.

---

## 13 · Diferencias con los MD anteriores (qué cambió y por qué)

| Tema | Decía `design.md` / `3 MD/` | Dice el CSS final (manda) |
|---|---|---|
| Card de caso `.cfc` | Sombra dura 6px + barra de acento de 8px arriba; hover 9px | Card plana, sin sombra ni barra; hover de Superficie |
| `.mc` | "CSS muerto, sin uso" | En uso (Ciberseguridad, Agentes SDLC) |
| `.sdlc-bundle` | Bloque de paquete SDLC | Reemplazado por `.sdlc-flow` / `.sdlc-pipeline` / `.sdlc-stage` |
| Alto del nav (Lima) | 120px que baja a 72px al hacer scroll | 96px (`--nav-height`) |
| Hero H1 (Lima) | `clamp(56px,8vw,124px)` | `clamp(46px,6.2vw,92px)` |
| `.slabel` / tags | 10 a 11px | Mínimo 12px en todo el sitio |
| Radio | "Siempre 0" | 0 solo en Lima (con tags de 20px); Teal usa píldora y 4px; Carbón 4px |
| `.hero-stats` | 4 columnas | 3 columnas (6 KPIs en 2 filas) |
| Ítems del nav | Home · Industrias · Servicios · Casos · Insights · IA Driven · Sobre · Carreras + "Agendar reunión" | Inicio · Servicios · IA Lab · Eventos · Sobre Soho + "Contáctanos" |
| Teal | Acento sin hex, fondos sin confirmar | Acento `#45CDB5`, fondo blanco, texto negro, Inter + Bricolage 900, botones píldora |
| Carbón | Acento lima `#C5FF4A` en documentos viejos | Acento violeta `#9E78F7` (rebrand C-002), PT Serif + Inter Tight + JetBrains Mono |
| Cursor personalizado y capas de fondo (canvas + grano) | Documentados como parte del sistema | Desactivados: el HTML aún trae `#CUR` y `.grain`, pero el cursor está oculto en las tres pieles (`display:none`, `cursor:auto`) y el grano no tiene estilo. Se retiran de este documento; conviene borrar esos contenedores del HTML |
| Navegación móvil | El menú se ocultaba sin reemplazo | Hamburguesa + panel, y filtros en bottom sheet (C-010) |

---

## 14 · Pendientes del sistema

1. **Botones de C-Carbón:** elegir opción A o B de la sección 11.
2. **`data-block` faltantes:** agregar `hero_slider`, `tabs`, `table` y `events` al HTML para que la equivalencia con el MD de contenidos sea uno a uno.
3. **Versiones de caché de las hojas de estilo:** hay tres esquemas distintos (`?v=` del HTML y `ASSET_V` de `main.js`); unificar (anotado en C-008).
4. **Tags redondeados en Lima** (`.stag`, `.ctag`, `.jbadge` con 20px): confirmar si es intencional, ya que contradice el lenguaje cuadrado de esa piel.
5. **`--muted2` en Lima:** reemplazar en placeholders por `--muted` si se quiere cumplir 4.5:1 también en ese texto auxiliar.

*Documento generado el 2026-11-03 a partir del CSS del sitio entregado el 2026-09-07, `design.md` y los 3 MD de `3 MD/`. Contraste calculado con la fórmula WCAG 2.x.*
