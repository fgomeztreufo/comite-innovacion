---
proyecto: "SOHO.LAT: Contenidos de Sitio Web 2026"
posicionamiento: "Business First, AI Driven"
version: "1.1"
fecha: "2026-11-03"
version_anterior: "1.0 (2026-07-07)"
fuente_de_verdad: >
  Sitio construido en soho-web, entrega final del 2026-09-07
  (soho-web-entrega-2026-09-07-final-v2.zip, carpeta apps/web/site).
  Esta versión reconcilia el MD con lo que está publicado en ese build.
idioma: "es"
nota_estructura: >
  Contenidos editoriales de todas las páginas del sitio en español.
  Se mantiene la convención de componentes mediante comentarios HTML
  (<!-- component: nombre -->) para que el motor de diseño (design.md y los
  MD de cada skin: Lima, Teal, Carbón) mapee cada bloque a su tratamiento.
  Cada página comienza con un bloque de metadatos SEO.
nota_puntuacion: >
  Este MD no usa rayas. El HTML publicado todavía contiene unas 70 rayas
  (ver changelog al final); al regenerar el sitio desde este MD se corrigen.
componentes_disponibles:
  - hero            # Bloque superior con título, bajada y CTA principal
  - hero_slider     # Hero rotativo de varias diapositivas (solo Home)
  - kpis            # Fila de indicadores numéricos
  - value_prop      # Propuesta de valor en texto destacado
  - tabs            # Bloque con pestañas (verticales de Home, fichas de agentes)
  - cards           # Grilla de tarjetas (servicios, industrias, soluciones)
  - case_strip      # Grilla de casos de éxito con filtros
  - case_card       # Ficha individual de caso (cliente, título, bajada, métricas, rubro)
  - logos           # Banda de logos de clientes o partners
  - steps           # Proceso o metodología por pasos
  - table           # Tabla comparativa
  - quote           # Cita o testimonio
  - events          # Listado de eventos con filtros y modal de registro
  - quiz            # Formulario por pasos (Staffing)
  - faq             # Preguntas frecuentes
  - cta             # Llamado a la acción de cierre
  - form            # Formulario de contacto, denuncia o sugerencia
---

<!-- ============================================================ -->
<!-- MAPA DEL SITIO (v1.1)                                        -->
<!-- ============================================================ -->

# Mapa del sitio

| Sección | Slug | Estado vs v1.0 |
|---|---|---|
| Home | `/` | Actualizada |
| Servicios | `/servicios/` | Actualizada (10 líneas oficiales) |
| IA Lab & Driven Strategy | `/ia/` | Nueva (absorbe la antigua página Soluciones) |
| AI Squad | `/ia-squad/` | Nueva |
| Agentes de IA para el SDLC | `/ia/agentes-sdlc/` | Nueva |
| Ciberseguridad (Certus by Soho) | `/servicios/ciberseguridad/` | Nueva (movida desde `/ciberseguridad/`, con redirect 301) |
| Diseño de Experiencia: Soho Studio | `/servicios/diseno-de-experiencia-soho-studio/` | Renombrada (antes `/servicios/diseno-de-experiencia`) |
| Staffing · Talent as a Service | `/servicios/talent-as-a-service/` | Actualizada |
| Software Factory | `/servicios/software-factory/` | Actualizada |
| Arquitectura & DevOps | `/servicios/arquitectura-cloud/` | Renombrada (slug se mantiene) |
| Consultoría Estratégica | `/servicios/consultoria-estrategica/` | Actualizada |
| Datos & Analítica | `/servicios/datos-analitica/` | Actualizada |
| Proyectos End-to-End | `/servicios/proyectos-end-to-end/` | Renombrada (antes `/servicios/proyectos-experiencia`) |
| Soho Academy | sin página | Nueva, marcada "Próximamente" |
| Industrias | `/industrias/` | Actualizada (6 sectores) |
| Casos de éxito | `/casos-de-exito/` | Actualizada (49 casos) |
| Eventos · Soho Talks | `/eventos/` | Nueva |
| Blog (Insights) | `/blog/` | Renombrada (antes `/insights`) |
| Somos Soho | `/sobre/` | Renombrada (antes `/somos-soho`) |
| Carreras | `/sobre/carreras/` | Actualizada |
| Compliance | `/compliance/` | Nueva |
| Canal de Denuncias | `/canal-de-denuncias/` | Nueva |
| Conversemos | `/agendar/` | Renombrada (antes `/agendar-reunion`) |
| Soluciones | `/soluciones` | Eliminada (contenido integrado en `/ia/`) |
| Socios y Alianzas | `/socios` | Eliminada (logos integrados en Home) |

---

<!-- ============================================================ -->
<!-- COMPONENTES TRANSVERSALES (HEADER / FOOTER)                  -->
<!-- ============================================================ -->

## Navegación principal (Header)
Inicio · Servicios · IA Lab · Eventos · Sobre Soho · Contáctanos

Selector de diseño ("Cambiar diseño"): A-Lima · B-Teal · C-Carbón

## Footer
- **Soho:** Sobre Soho · Eventos · Blog · Casos de éxito · Trabaja con nosotros · Compliance
- **Servicios:** IA Lab & Driven Strategy · Ciberseguridad · Diseño de Experiencia: Soho Studio · Staffing · Talent as a Service · Software Factory · Arquitectura & DevOps · Consultoría Estratégica · Datos & Analítica · Proyectos End-to-End
- **Contacto:** Conversemos · WhatsApp · LinkedIn · Instagram · YouTube · Podcast
- **Certificaciones:** ISO/IEC 27001 · ISO/IEC 20000-1 · ISO 9001
- **Legal:** © 2026 Soho · 30 años
- **Claim de cierre:** *Business first, AI Driven.*

## Agente de voz (transversal)
Orbe "agente soho" con la indicación "Toca para hablar". En Home, la vista de voz dice: "La IA te escucha y te lleva a donde necesitas", con atajos a Industrias, Servicios, Sistemas de diseño y Conversemos.

---

<!-- ============================================================ -->
<!-- PÁGINA 1 · HOME                                              -->
<!-- ============================================================ -->

# Home

- **slug:** `/`
- **title:** Soho · Ingeniería de producto e IA para banca y retail
- **meta-description:** 30 años transformando banca, retail y seguros en Latinoamérica. Ingeniería de producto y agentes de IA que mueven indicadores de negocio.

<!-- component: hero_slider -->
### Diapositiva 1 · AI Squad
**Eyebrow:** AI Squad · Ejecución de IA para Empresas
## IA Squad, de la idea a producción, sin perder el rigor.
Células híbridas de IA e ingeniería senior que llevan tu prototipo a software listo para producción, con la velocidad de la IA y el control de un equipo experto.

[Conoce IA Squad](/ia-squad/) · [Conversemos](/agendar/?svc=AI%20Squad)

### Diapositiva 2 · Ciberseguridad
## Ciberseguridad de misión crítica. No un integrador más.
Certus by Soho: portafolio seleccionado por categoría, atención directa y foco total en Ley 21.663 / ANCI.

[Conoce Certus by Soho](/servicios/ciberseguridad/) · [Conversemos](/agendar/?svc=Ciberseguridad)

### Diapositiva 3 · Posicionamiento
## Business first, AI Driven.
Menos ruido tecnológico, más impacto financiero. Inyectamos IA First donde el negocio más lo necesita: banca, retail, seguros y telecomunicaciones de misión crítica.

[Ver servicios](/servicios/) · [Conversemos](/agendar/)

<!-- component: kpis -->
- **30** años
- **15** países
- **7** delivery centers
- **150** profesionales
- **540** clientes
- **+1.520** proyectos

<!-- component: tabs -->
**Eyebrow:** Tres verticales, un solo criterio
## La IA no es un área. Es la capa que atraviesa todo.
Diseño, TI y Staffing no compiten por recursos: comparten la misma inteligencia. La misma orquestación de agentes que acelera un research también revisa una arquitectura y filtra al talento correcto antes de que llegue a tu equipo.

#### 01 · Diseño · Experiencia Business-First
### Diseñar sin datos es solo opinar.
Investigamos con usuarios reales antes de mover un solo pixel. Arquitectura de información limpia, contenido que guía y decisiones que se sustentan en evidencia, no en gusto personal, para que cada clic acerque a tu usuario a resolver lo que vino a resolver.
- **IA en el flujo:** Living Personas mantiene el research vivo sprint a sprint, accesible desde Jira o Confluence antes de cada decisión. El conocimiento del usuario no se archiva al cerrar el discovery.
- **Líneas de especialidad:** Arquitectura de Información · Design Systems · UX Content Strategy · User Research
- **Evidencia:** Priorizar el diseño no es un lujo: las empresas que lo hacen crecen sus ingresos un 10% al año, frente al 3% a 6% del resto de su industria (McKinsey, *The Business Value of Design*, con mediciones en banca, retail y consumo).
- **Modalidad:** Proyectos de 3 a 6 meses, bajo productos y servicios.

[Conversemos sobre tu experiencia](/agendar/?svc=Diseño%20de%20Experiencia) · [Ver Diseño de Experiencia](/servicios/diseno-de-experiencia-soho-studio/)

#### 02 · TI · Ingeniería de misión crítica
### Escalar sin interrumpir la operación.
Modernizamos sistemas legados y arquitecturas multi-cloud con el mismo rigor con el que operamos banca y retail hace tres décadas. Menos deuda técnica, más velocidad de entrega, cero sobresaltos en producción.
- **IA en el flujo:** AI Code Accelerator y AI Quality Guardian acompañan cada pull request con criterio de arquitecto senior, acelerando el ciclo de entrega entre 30% y 50% sin ceder el control humano de las decisiones críticas.
- **Líneas de especialidad:** Desarrollo Full-Stack · DevOps · Multi-Cloud & Journey to Cloud · QA Automatizado
- **Evidencia:** Flujos de IA aceleran el ciclo de entrega entre 30% y 50% (estimación de industria / Soho).
- **Modalidad:** Time & Material o contratos flexibles desde 3 meses.

[Conversemos sobre tu arquitectura](/agendar/?svc=Software%20Factory%20%26%20Cloud) · [Ver Software Factory & Cloud](/servicios/software-factory/)

#### 03 · Staffing · Talent as a Service
### El talento correcto, en el momento preciso.
El reclutamiento técnico largo e impreciso paraliza proyectos críticos. Conectamos a tu organización de forma inmediata con especialistas de élite validados por nuestro Hub, mitigando el riesgo de una contratación directa que se demora meses.
- **IA en el flujo:** AI Business Analyst convierte tu necesidad de negocio en criterios de búsqueda claros en horas, no semanas. El mismo agente que hoy transforma un correo en user stories filtra y prioriza al perfil correcto para tu equipo.
- **Líneas de especialidad:** Freelance Hub · Executive & Critical Hunting · Talento ad-hoc hiper-específico
- **Evidencia:** Acceso a un Hub de especialistas ya validados en +1.520 proyectos ejecutados por Soho.
- **Modalidad:** Contratos flexibles desde 3 meses, con respaldo operacional de Soho.

[Conversemos sobre tu equipo](/agendar/?svc=Staffing%20·%20Talent%20as%20a%20Service) · [Ver Staffing · Talent as a Service](/servicios/talent-as-a-service/)

<!-- component: value_prop -->
**Eyebrow:** Quiénes somos
## Las herramientas cambian. El rigor permanece.
Durante tres décadas diseñamos y estructuramos el entorno digital de las industrias más complejas de LATAM. Hoy cruzamos el Atlántico bajo un nuevo paradigma: no experimentamos con tecnología, convertimos la Inteligencia Artificial en resultado de negocio medible.

<!-- component: cards -->
### Soluciones para tu negocio
- **IA First:** Agentes autónomos y SDLC agéntico con compliance, seguridad y KPIs medibles. La IA en el núcleo del flujo de ingeniería, no como adorno.
- **Diseño Business-First:** Viajes de usuario memorables de punta a punta, con research que mueve indicadores de negocio y no solo entregables bonitos.
- **Ingeniería de misión crítica:** Modernización elástica, segura y de alta disponibilidad. Donde otros ven complejidad legacy, aplicamos método y predictibilidad.

<!-- component: logos -->
### Aliados en el día a día
AWS · Azure · Google Cloud · React · Angular · Vue.js · Next.js · Node.js · Flutter · Figma · Jira

## ¿Tienes una idea? Construyámosla y escalémosla.

<!-- component: cards -->
**Eyebrow:** Experimento · Elige tu vista
## Un design system, tres formas de verlo.
Todo lo que ves en soho.lat vive en un único sistema de componentes. Cambia el archivo de diseño (MD) que lo viste y cambia todo (tipografía, color, textura) sin tocar una sola línea de estructura.

¿Qué es un "diseño MD"? La documentación completa del sistema visual (color, tipografía, componentes, accesibilidad) en Markdown como fuente única de verdad. Es la convergencia de Figma (visual) y PDF (estático) en texto plano, lista para que una IA la use como instrucción directa, sin adivinar la marca. Todavía es un estándar emergente en la industria, y Soho ya lo usa en producción antes de que se vuelva la norma.

- **Más velocidad:** Páginas o pieles nuevas se arman en horas, no semanas, reutilizando el mismo sistema de componentes.
- **Consistencia real:** Mismo botón, mismo hover, mismo contraste en cualquier página, sin depender de memoria.
- **Agiliza con IA:** La IA no adivina colores ni espaciados: los lee del MD y los aplica directo, sin ida y vuelta.

Recorre cada skin en movimiento antes de elegir. Lo que ves en el video es el sitio real, no una captura:
- **A-Lima:** Blanco absoluto, ángulos rectos, lima eléctrico.
- **B-Teal:** Turquesa cálido, formas redondeadas, tipografía cercana.
- **C-Carbón:** Carbón casi negro, serif editorial, señal violeta en la oscuridad.

<!-- component: events -->
**Eyebrow:** Próximos eventos · Soho Talks
## Conversaciones sobre IA aplicada al negocio.
(Se alimenta del listado de `/eventos/`.)

[Ver todos los eventos](/eventos/)

<!-- component: cards -->
**Eyebrow:** Blog · Soho Insights
## Menos tendencias, más resultados.
- **De Empresa Tradicional a IA-Powered: El Manual de Transformación** (Artículo · IA · Innovación · 25.08.2025): La conversación sobre Inteligencia Artificial a menudo se pierde en la teoría o en los chatbots. Basado en una charla con Aaron Cassorla (CEO de Omnix), este manual va directo a la trinchera operacional: orquestar disrupciones, no solo automatizar procesos.
- **Design System: Eficiencia y Coherencia en Productos Digitales (PedidosYa)** (Artículo · Diseño · TI · 29.07.2025)
- **Accesibilidad Digital: Una obligación legal, una oportunidad inclusiva** (Artículo · Diseño · UX · 21.07.2025)

[Ver más publicaciones](/blog/)

<!-- component: logos -->
**Eyebrow:** Partners tecnológicos
## Con la tecnología de los líderes globales en ciberseguridad y cloud.
Aiuken Cybersecurity · AWS · Claroty · CrowdStrike · Datadog · Google Cloud · GPNET · Inside Security · KnowBe4 · Kriptos · Netskope · Omnix · Proofpoint · Rubrik · VU

<!-- component: cta -->
## Inteligencia continua para negocios de impacto real.
[Contáctanos](/agendar/)

---

<!-- ============================================================ -->
<!-- PÁGINA 2 · SERVICIOS                                         -->
<!-- ============================================================ -->

# Servicios

- **slug:** `/servicios/`
- **title:** Servicios · Soho · Consultoría, ingeniería y agentes de IA
- **meta-description:** Consultoría, diseño, software factory, datos, cloud, IA y talento. Cada servicio responde a un objetivo de negocio medible.

<!-- component: hero -->
**Eyebrow:** Servicios
## Business first: tecnología que impacta el negocio.
Cada arquitectura, cada línea de código y cada agente autónomo responde directamente a un objetivo financiero o estratégico medible. Entendemos el código, pero pensamos en el negocio.

<!-- component: cards -->
## Nuestras líneas de servicio (listado oficial 2026)
1. **IA Lab & Driven Strategy** (`/ia/`): IA aplicada con estrategia, compliance y ejecución para transformar el ciclo de vida del software. *Tags: Agentes · SDD · Agentic Workflows*
2. **Ciberseguridad** (`/servicios/ciberseguridad/`): Certus by Soho: ciberseguridad de misión crítica sobre CrowdStrike, Netskope y Kriptos, construida por quien ya opera la misión crítica. *Tags: Endpoint · Red & Datos · Defensa continua*
3. **Diseño de Experiencia: Soho Studio** (`/servicios/diseno-de-experiencia-soho-studio/`): Viajes de usuario Business-First con User Research avanzado. Incluye Living Personas. *Tags: UX/UI · Research · Design Systems*
4. **Staffing · Talent as a Service** (`/servicios/talent-as-a-service/`): Talento técnico especializado on-demand para mitigar cuellos de botella. Desde 3 meses. *Tags: Squads · Hunting · TI*
5. **Software Factory** (`/servicios/software-factory/`): Ingeniería front y back amplificada por squads híbridos con agentes de IA nativos en el IDE. *Tags: Micro-Frontends · APIs · QA Auto*
6. **Arquitectura & DevOps** (`/servicios/arquitectura-cloud/`): Modernización elástica, segura y de alta disponibilidad. Journey to Cloud controlado. *Tags: DevOps · Multi-Cloud · Migración*
7. **Consultoría Estratégica** (`/servicios/consultoria-estrategica/`): Roadmaps de madurez digital y marcos de Business Agility. Proyectos de 3 a 6 meses. *Tags: Discovery · Change Mgmt · Open Innovation*
8. **Datos & Analítica** (`/servicios/datos-analitica/`): De la recolección a la monetización del dato, con analítica predictiva y prescriptiva. *Tags: Data Governance · CoE · Predictiva*
9. **Proyectos End-to-End** (`/servicios/proyectos-end-to-end/`): Productos digitales de extremo a extremo: MVPs, canales transaccionales y Design Systems. *Tags: MVP · Canales · E2E*
10. **Soho Academy** (Próximamente, sin página): Formación y upskilling en IA aplicada para equipos técnicos, pensada para acelerar la adopción real dentro de tu organización. *Tags: Upskilling · IA Aplicada · Certificaciones*

<!-- component: cta -->
## ¿Qué desafío movemos primero?
[Contáctanos](/agendar/)

---

## IA Lab & Driven Strategy

- **slug:** `/ia/`
- **title:** IA First · Soho · Agentes de IA con estrategia y ejecución
- **meta-description:** Consultoría AI-First y agentes especializados para acelerar análisis, desarrollo y calidad, con supervisión humana en cada etapa.

<!-- component: hero -->
**Eyebrow:** IA Lab & Driven Strategy
### IA aplicada con estrategia y ejecución.
Combinamos consultoría AI-First con agentes especializados para acelerar análisis, desarrollo y calidad. Diseñamos una adopción responsable, medible y orientada a resultados, con supervisión humana en cada etapa.

*Tags: Estrategia AI-First · Agentes especializados · Impacto medible · Supervisión humana*

<!-- component: cards -->
### Capacidades clave
- **Estrategia AI-First:** Definimos gobierno, roadmap, modelo operativo y KPIs para una adopción de IA segura y escalable.
- **AI SDLC Platform:** Integramos agentes para análisis funcional, aceleración de código, quality guardrails y testing automatizado.
- **AI Software Factory:** Potenciamos equipos híbridos humano + IA para construir productos digitales con mayor velocidad y calidad.
- **Agentic Workflows:** Automatizamos procesos y orquestamos agentes para ejecutar tareas de bajo valor y liberar capacidad del equipo.

<!-- component: cards -->
**Eyebrow:** Programas de IA Lab
### Dos formas de llevar la IA a producción.
- **AI Squad** (`/ia-squad/`): Células híbridas de IA y talento senior que llevan un prototipo a producción sin perder rigor de ingeniería. *Tags: AI Squads · MVP · Legacy*
- **Agentes de IA para el SDLC** (`/ia/agentes-sdlc/`): Cuatro agentes que trabajan dentro de su ciclo de desarrollo, desde el requisito hasta el despliegue, con supervisión humana en cada paso. *Tags: 4 agentes · SDLC completo*

<!-- component: kpis -->
**Eyebrow:** Impacto medible
- **-70% análisis funcional:** Convierte documentos, reuniones e ideas en historias de usuario y criterios de aceptación listos para backlog.
- **-35% desarrollo estándar:** Genera frontend, backend y APIs reutilizables siguiendo estándares de arquitectura del equipo.
- **-50% esfuerzo en pruebas:** Crea casos de prueba y scripts automatizados a partir de historias aprobadas.
- **+65% detección temprana:** Analiza logs, resultados de ejecución y errores CI/CD para anticipar riesgos antes de producción.

<!-- component: cards -->
**Eyebrow:** Soluciones empaquetadas
### Seguridad y compliance desde el diseño.
- **Automatización de procesos:** Flujos manuales densos convertidos en workflows agénticos autónomos. → erradica la fuga de clientes
- **IA para ventas y operaciones:** Agentes que cruzan datos de sistemas heredados para decidir en bajo nivel. → Banco General · Stella
- **Optimización de soporte:** Portales de autoatención que liberan operación y mejoran el NPS. → Metlife · 60% trámites migrados
- **Optimización de conversión:** Funnels y landings predictivas bajo estrategias CRO. → Cable Onda · +45% ventas digitales

<!-- component: case_strip -->
**Eyebrow:** Casos de éxito
### IA que acelera sin soltar el control.
- **Banco Ficensa (Honduras) · SDLC acelerado con agentes IA:** Suite de agentes IA orquestados que generan componentes backend desde historias de usuario. +70% time-to-value · Backend automatizado por capas.
- **Bci Seguros (Chile) · 20 repositorios modernizados con IA:** Agentes IA que migraron y estandarizaron hasta 20 repositorios, acelerando frente a los 2 años presupuestados.
- **SOHO (Chile · Regional) · Suite AI Agentic SDLC:** Ecosistema de IA interno sobre +1.520 proyectos, con gobernanza DevSecOps human-in-the-loop. -70% análisis de requerimientos · -35% desarrollo de código.

[Ver más casos de éxito](/casos-de-exito/)

<!-- component: cta -->
### ¿Qué proceso automatizamos primero?
[Contáctanos](/agendar/?svc=IA%20Lab%20%26%20Driven%20Strategy)

---

## AI Squad

- **slug:** `/ia-squad/`
- **title:** AI Squad · Soho · Ejecución de IA para Empresas
- **meta-description:** Células de trabajo híbridas IA + ingeniería senior: productización de MVPs, modernización legacy, shift-left quality e integración de datos, con supervisión humana en cada línea de código.

<!-- component: hero -->
**Eyebrow:** AI Squad · Ejecución de IA para Empresas (volver a IA Lab)
### Escribir prompts es fácil. Desplegar en producción es ingeniería.
Olvídate de los prototipos frágiles. Combinamos la velocidad de la Inteligencia Artificial con el rigor de nuestros ingenieros expertos para escalar tus ideas y transformarlas en soluciones empresariales reales.

<!-- component: cards -->
**Eyebrow:** El problema
### El verdadero costo de la IA no está en la tecnología.
Es el retrabajo. Lograr que una herramienta de IA genere una demo visual es fácil. Convertir esa demo en un sistema seguro, escalable, integrado y bajo los estándares de tu industria requiere ingeniería real.
- **El riesgo del enfoque amateur:** Prompts improvisados, resultados inconsistentes, vulnerabilidades de seguridad y un código desechable que tu equipo interno terminará reescribiendo.
- **La garantía de nuestro enfoque:** Procesos estructurados, arquitectura de software sólida, estándares de UX/UI corporativos y supervisión humana experta en cada línea de código.

<!-- component: value_prop -->
**Eyebrow:** El acelerador
### Acelera tu SDLC con IA. Menos trabajo pesado, más time to value.
Agentificamos el ciclo de desarrollo completo, desde el requisito hasta el deploy, para que tu equipo deje de perder semanas en retrabajo, revisión manual y bugs de regresión. No reemplazamos a tus desarrolladores: les devolvemos el tiempo para lo que realmente mueve el negocio.

<!-- component: steps -->
**Eyebrow:** Paquete SDLC Completo
### El ciclo de desarrollo completo, cubierto por agentes de IA con supervisión humana en cada fase.
Desde la historia de usuario hasta el deploy en producción: Business Analyst, Code Accelerators, Quality Guardian y Quality Testing trabajando como un solo sistema, no como cuatro herramientas sueltas.
1. **AI Business Analyst:** Requisitos → backlog
2. **AI Code Accelerators:** Spec → código
3. **AI Quality Guardian:** Código → revisión segura
4. **AI Quality Testing:** Revisión → deploy confiable

- **2–3×** más velocity sostenida, sin aumentar headcount
- **40–60%** menos tiempo entre idea y deploy en producción
- **50–70%** menos incidentes de producción

Implementación escalonada por fases, con métricas propias desde la semana uno.

[Ver los 4 squads SDLC](/ia/agentes-sdlc/#agentes)

<!-- component: cards -->
**Eyebrow:** La solución
### Conoce los AI Squads.
La IA ejecuta, nuestros humanos validan. Un AI Squad es una célula de trabajo híbrida y autónoma: la Inteligencia Artificial asume el trabajo pesado de codificación, análisis y pruebas a una velocidad sin precedentes, mientras nuestros arquitectos, diseñadores y QA testers validan cada paso para asegurar que el producto final cumpla con las exigencias de tu negocio.

*Filtro por tipo: Todos · Transversal · Retail · Salud · B2B. Cada squad cierra con un botón "Conversemos" que precarga el servicio en `/agendar/`.*

- **Productización (MVP)** (Delivery · MVP): Auditamos e industrializamos prototipos generados por IA hasta convertirlos en un producto funcional en semanas: código de grado empresarial, con arquitectura sólida, bases de datos y seguridad, el rigor que un prototipo no trae de fábrica.
  - Aplicación funcional con UX/UI bajo estándares corporativos
  - Arquitectura lista para escalar, no solo para demostrar
  - Documentación técnica completa para tu equipo interno
- **Modernización Legacy** (Delivery · Legacy): Extracción segura de la lógica de negocio atrapada en tus sistemas antiguos, reescrita en una arquitectura moderna y conectable en la nube, sin detener la operación y eliminando la deuda técnica.
  - Arquitectura moderna, segura y escalable
  - Migración por fases, sin downtime crítico
  - Trazabilidad completa de la lógica de negocio migrada
- **Shift-Left Quality** (Delivery · Quality): Integramos pruebas automatizadas y análisis de seguridad desde el primer commit, no al final del proyecto. Detectamos bugs y vulnerabilidades antes del despliegue para que tus ingenieros senior dejen de apagar incendios en producción.
  - Código libre de vulnerabilidades conocidas
  - Reportes de pentesting incluidos
  - Cobertura de tests automatizados desde el día uno
- **Integración y Datos** (Delivery · Data): Conectamos tus plataformas (CRM, ERP) y consolidamos los flujos de información en un solo lugar confiable.
  - APIs robustas y documentadas
  - Pipelines de datos gobernados
  - Consolidación de fuentes dispersas en un solo flujo
- **AI Business Analyst** (SDLC · Requisitos): Transformamos ideas abstractas o reuniones de negocio en PRDs, épicas e historias de usuario con criterios de aceptación claros, listos para que cualquier equipo de desarrollo los ejecute, en horas en vez de semanas.
  - Historias con criterios de aceptación estructurados
  - Diagramas de flujo y mapa de dependencias
  - Integración nativa con Jira y Confluence
- **AI Code Accelerators** (SDLC · Desarrollo): Generamos código front, back y APIs sobre los arquetipos ya validados de tu organización, con el contexto completo del repositorio.
  - Sub-agentes especializados por capa (front, back, APIs)
  - Completa funciones con el contexto real del repositorio
  - Documenta código legado
- **AI Quality Guardian** (SDLC · Revisión): Revisamos cada pull request con criterio de arquitecto senior y detectamos vulnerabilidades OWASP antes de que lleguen a producción.
  - Análisis semántico de logs en CI/CD (Jenkins)
  - Evaluación de calidad con SonarQube por PR
  - Reporteo operativo directo a dashboard
- **AI Quality Testing** (SDLC · Testing): Generamos y mantenemos la suite de pruebas (unitarias, integración y regresión) en cada commit.
  - Scripts Cypress, Playwright y Appium
  - Ejecución automática en cada commit
  - Corrección con retroalimentación directa al Code Accelerator
- **Fábrica de Agentes** (Innovación · Agentes): Tu propio "empleado" de IA: construimos, conectamos y mantenemos agentes diseñados específicamente para tus procesos. Tú solo los usas, nosotros los mantenemos vivos.
  - Agentes a medida para tus procesos específicos (copys, extracción de datos, más)
  - Conectados a tus sistemas y flujos de trabajo reales
  - Mantenimiento y actualización continua: tú solo los usas
- **Diagnóstico de Madurez en IA** (Innovación · Diagnóstico): Sabe dónde estás parado antes de invertir. Diagnosticamos en pocas semanas qué tan lista está tu organización para adoptar IA y qué casos de uso te dan ROI real.
  - Diagnóstico de madurez organizacional en pocas semanas
  - Priorización de casos de uso por ROI real
  - Hoja de ruta de adopción de IA, sin humo
- **Prototipado Continuo** (Innovación · Prototipado): Acceso continuo a generación de prototipos, flujos y landing pages a la velocidad que tu equipo de Growth necesita. Iteramos al ritmo de una startup.
  - Prototipos, flujos y landing pages a demanda
  - Iteración al ritmo de tu equipo de Growth
  - Validación de conceptos antes de invertir en desarrollo
- **Hiperpersonalización de Experiencia** (Delivery · Personalización): Agentes que adaptan en tiempo real descripciones, banners y recomendaciones de tu e-commerce al comportamiento de cada usuario, para maximizar conversión.
  - Descripciones, banners y recomendaciones dinámicas
  - Ajuste en tiempo real al comportamiento de cada usuario
  - Enfocado en maximizar conversión
- **Control de Calidad Automatizado** (Modernización · Design System): El guardián de tu marca: un agente que revisa continuamente si las interfaces en producción respetan tu Sistema de Diseño y tus estándares de accesibilidad.
  - Revisión continua de interfaces contra tu Design System
  - Verificación de estándares de accesibilidad
  - Detecta desvíos antes de que lleguen al usuario
- **Resolución y Triaje Automatizado** (Operaciones · Triaje): Asistentes integrados a tu CRM, ERP o sistema de agendamiento que ejecutan acciones reales y resuelven hasta el 70% de los tickets sin intervención humana.
  - Integrado a tu CRM, ERP o sistema de agendamiento
  - Ejecuta acciones reales, no solo responde preguntas
  - Resuelve hasta el 70% de los tickets sin intervención humana
- **Productividad Comercial (RevOps)** (Operaciones · RevOps): IA que acompaña a tus vendedores: transcribe reuniones, extrae compromisos, redacta correos de seguimiento y actualiza tus oportunidades en el CRM.
  - Transcripción de reuniones y extracción de compromisos
  - Redacción automática de correos de seguimiento
  - Actualización automática de oportunidades en tu CRM
- **Productización de Prototipos IA** (Delivery · Prototipos): Auditamos tu prototipo hecho con herramientas de vibe-coding (Lovable, v0, Bolt) y lo reconstruimos con arquitectura, seguridad y estándares de diseño enterprise, partiendo de algo que ya validaste, no de una hoja en blanco.
  - Auditoría del prototipo: qué se salva, qué se reconstruye
  - Documento de requisitos y flujos extraídos
  - Producto reconstruido listo para producción
- **Suscripción por Tiers** (Modelo · Staffing): En vez de vender solo dotación de personas, paquetes mensuales Core / Plus / Max con cupo de proyectos y tiempos de respuesta diferenciados: previsibilidad de ingreso recurrente para tu operación y espacio para crecer entre tiers.
  - 3 tiers con cupo de proyectos/horas y tiempos de respuesta diferenciados
  - Acuerdo de nivel de servicio (SLA) por tier
  - Modelo de facturación recurrente mensual
- **Gobernanza y Documentación** (Modelo · Gobernanza): Trazabilidad, documentación y cumplimiento como parte del entregable (no solo en la ejecución), pensado para clientes enterprise en banca, seguros y retail que necesitan evidencia, no solo software funcionando.
  - Plantilla de documentación estándar (arquitectura, decisiones, pruebas) en cada proyecto
  - Checklist de cumplimiento: seguridad, accesibilidad, protección de datos
  - Sección de gobernanza incluida en la propuesta comercial

<!-- component: steps -->
**Eyebrow:** Cómo trabajamos
### Un proceso simple, transparente y enfocado en resultados.
1. **Discovery y Definición:** Analizamos tus requerimientos de negocio y técnicos para asignarte el AI Squad exacto que tu proyecto necesita.
2. **Ejecución Híbrida:** Los agentes de IA de nuestro Squad construyen la base de código y las pruebas con una rapidez que la ingeniería tradicional no puede igualar.
3. **Filtro de Calidad Humana:** Nuestros expertos revisan exhaustivamente la seguridad, usabilidad y arquitectura. La IA propone, el humano decide.
4. **Despliegue y Transferencia:** Te entregamos un producto funcionando, integrado en tus entornos, completamente documentado y listo para operar.

<!-- component: cards -->
**Eyebrow:** Modelo de inversión
### Contrata capacidad, no sorpresas.
Despídete de los presupuestos impredecibles. Nuestro modelo se basa en células de trabajo con todo lo necesario para ir de la idea a producción, sin letras chicas.

¿Qué incluye la tarifa de tu AI Squad?
- **Supervisión Experta:** Talento humano: arquitectos, diseñadores y testers que dirigen la calidad del entregable.
- **Capacidad de IA Incluida:** El motor: un volumen holgado de procesamiento IA, calculado para cubrir el 95% de los proyectos corporativos. Sin "taxímetros" corriendo.
- **Escalabilidad Transparente:** Si tu proyecto requiere procesar volúmenes masivos de datos, te presentamos una ampliación de infraestructura clara y pre-aprobada por ti. Cero costos ocultos.
- **Foco en el Entregable:** Al estandarizar los costos operativos, tú y nuestro equipo se concentran en lo único que importa: lanzar un producto exitoso al mercado.

<!-- component: cta -->
### ¿Listo para llevar tu idea a producción sin fricciones?
Deja de experimentar con herramientas aisladas y comienza a construir software de grado empresarial con la velocidad de la Inteligencia Artificial.

[Contáctanos](/agendar/?svc=AI%20Squad)

---

## Agentes de IA para el SDLC

- **slug:** `/ia/agentes-sdlc/`
- **title:** Agentes de IA para el SDLC · Soho · IA Lab
- **meta-description:** Cuatro agentes de IA para el ciclo de desarrollo (Business Analyst, Code Accelerators, Quality Guardian y Quality Testing), individuales o como paquete SDLC completo.

<!-- component: hero -->
**Eyebrow:** IA Lab · Agentes de IA para el SDLC (volver a IA Lab)
### Su equipo ya sabe programar bien. Que lo haga tres veces más rápido.
Cuatro agentes de IA que trabajan dentro de su ciclo de desarrollo, desde el requisito hasta el despliegue, con supervisión humana en cada paso. No reemplazan a su equipo: le devuelven el tiempo que hoy se pierde en retrabajo, revisión manual de código y errores de regresión.

*Tags: SDLC completo · 4 agentes + Living Personas · Human-in-the-loop · Implementación en 1 a 4 semanas*

<!-- component: kpis -->
- **2–3×** más velocidad sostenida, sin aumentar la dotación de personal
- **40–60%** menos tiempo entre idea y deploy en producción
- **50–70%** menos incidentes de producción

<!-- component: kpis -->
**Eyebrow:** El problema
### El desarrollo de software tiene una tasa de éxito estructuralmente baja.
No es un problema de talento. Es un problema de método: requisitos ambiguos, revisiones lentas y cobertura de pruebas insuficiente se acumulan proyecto tras proyecto, y el costo lo paga el tiempo de salida al mercado.
- **31%** de los proyectos de software cumple sus objetivos originales
- **50%** sufre retrasos o sobrecostos significativos
- **19%** es cancelado antes de completarse

*Fuente: CHAOS Report 2020/2021, validado enero 2026 · BCG, The Tech Function of 2025.*

<!-- component: kpis -->
**Eyebrow:** El cambio ya está ocurriendo
### Los equipos con IA bien implementada ya sacan ventaja.
La adopción de IA en el ciclo de desarrollo no es una apuesta a futuro: ya está midiéndose en equipos reales, con resultados consistentes en velocidad y calidad.
- **+40%** de productividad en equipos con herramientas de IA

*Fuente: McKinsey, mayo 2024, datos de implementaciones reales.*

<!-- component: table -->
**Eyebrow:** Antes de elegir un agente
### No toda la IA en el SDLC opera igual.
Hay tres formas de trabajar con IA en desarrollo, y elegir la equivocada para el problema equivocado es la razón número uno por la que las implementaciones no rinden. Así las diferenciamos:

| | Paradigma 01 · Copilot | Paradigma 02 · Assisted Agentic Code | Paradigma 03 · Autonomous Agentic Code |
|---|---|---|---|
| Cómo opera | El desarrollador escribe; la IA sugiere línea a línea. | El desarrollador revisa; la IA edita con contexto completo. | El desarrollador aprueba; la IA orquesta todo el ecosistema. |
| Rol del desarrollador | Conductor que escribe | Revisor que edita | Orquestador que aprueba |
| Contexto | Archivo local actual | Repositorio completo | Ecosistema empresarial |
| Ideal para | Mantenimiento diario y scripts | Refactorizar módulos legados | Replatform total y greenfield |

<!-- component: quote -->
El error más común es implementar agentes aislados. El valor real está en la orquestación: que el Business Analyst alimente al Code Accelerator, que el Quality Guardian evalúe lo que produce y que el Quality Testing cierre el ciclo antes del merge.

**2–3× más velocidad sostenida, sin aumentar la dotación de personal.**

Nuestros cuatro agentes operan en el segundo y tercer paradigma: revisan y editan con el contexto completo del repositorio, y en los flujos más maduros orquestan el ecosistema completo, siempre con un humano aprobando antes del merge.

<!-- component: cards -->
**Eyebrow:** El portafolio
### Cuatro agentes. Una fase del SDLC cada uno.
Requisitos, desarrollo, revisión y testing: los cuatro momentos donde hoy se pierde más tiempo y se filtran más errores. Cada agente embebe inteligencia en su fase, y juntos cierran el ciclo completo antes del merge.
- **AI Business Analyst:** Requisitos ambiguos → historias de usuario con criterios de aceptación, en horas.
- **AI Code Accelerators:** Genera front, back y APIs sobre los arquetipos validados de su organización.
- **AI Quality Guardian:** Revisa cada PR con criterio de arquitecto senior y detecta vulnerabilidades OWASP.
- **AI Quality Testing:** Genera y mantiene la suite de pruebas (unitarias, integración y regresión) en cada commit.

<!-- component: tabs -->
**Eyebrow:** Ficha por agente
### Problema, solución y el número que lo prueba.
Cada agente resuelve un cuello de botella específico de su fase. Se pueden implementar por separado, comenzando por el que represente el mayor costo actual para su negocio.

#### 01 · Business Analyst · Fase de Requisitos
**Fase 01 · Requisitos**
### De requisito ambiguo a backlog listo.
Requisitos ambiguos generan retrabajo constante: entre 20% y 40% del tiempo del equipo se pierde en aclaraciones entre negocio y tecnología. AI Business Analyst convierte necesidades de negocio en historias de usuario con criterios BDD, diagramas de flujo y estimación preliminar. El Product Owner valida, ajusta y aprueba el backlog.
- **IA en el flujo:** integración nativa con Jira y Confluence. Reduce de 2 a 3 semanas a 2 a 3 días el tiempo de especificación por historia.
- **Resultados:** 70% menos tiempo en análisis y documentación · 35% menos retrabajo por requisitos mal especificados · 2 a 3 días vs. 2 a 3 semanas por especificación.
- **Ideal para:** Squads en paralelo, backlog creciente, distancia entre negocio y tecnología.
- **Implementación:** 2 a 4 semanas.

[Conversemos sobre sus requisitos](/agendar/?svc=AI%20Business%20Analyst)

#### 02 · Code Accelerators · Fase de Desarrollo
**Fase 02 · Desarrollo**
### Código estándar, generado con su propio criterio.
Un desarrollador senior escribe código efectivo solo 2 a 4 horas al día; el resto se va en boilerplate y cambio de contexto. AI Code Accelerators genera código front y back sobre los arquetipos validados de su organización, con contexto de todo el código base. El desarrollador revisa, ajusta y aprueba antes del merge.
- **IA en el flujo:** sub-agentes especializados por capa (front, back, APIs) que completan funciones con el contexto real del repositorio y documentan código legado.
- **Resultados:** 35% a 70% menos tiempo en código estándar front/back · 40% a 60% menos tiempo en boilerplate · 4× a 8× de ROI sobre el costo de la herramienta.
- **Ideal para:** Codebases de +100K líneas, deuda técnica alta o squads con rotación.
- **Implementación:** 1 a 2 semanas.

[Conversemos sobre su código base](/agendar/?svc=AI%20Code%20Accelerators)

#### 03 · Quality Guardian · Revisión y Arquitectura
**Fase 03 · Revisión y arquitectura**
### Cada pull request, revisado con criterio senior.
Los code reviews manuales toman 2 a 4 días y son inconsistentes: las vulnerabilidades que se escapan llegan a producción. AI Quality Guardian revisa cada pull request contra los estándares propios de su organización y contra OWASP Top 10. El equipo recibe hallazgos priorizados y decide qué corregir.
- **IA en el flujo:** analiza pipelines de CI/CD (Jenkins), evalúa calidad por PR con SonarQube y reporta directo a dashboard operativo.
- **Resultados:** 65% más detección temprana de defectos · 60% menos vulnerabilidades en producción · 30% a 50% menos incidentes de producción.
- **Ideal para:** Equipos regulados (fintech, healthtech) o con contribuidores externos.
- **Implementación:** 1 a 3 semanas.

[Conversemos sobre su proceso de revisión de código](/agendar/?svc=AI%20Quality%20Guardian)

#### 04 · Quality Testing · Testing y QA
**Fase 04 · Testing y QA**
### Cobertura de pruebas que no se queda atrás.
Cobertura de tests de 40% a 60%. Las regresiones representan entre el 40% y el 80% de los defectos que llegan a producción. AI Quality Testing genera y mantiene pruebas unitarias, de integración y regresión a partir de las historias aprobadas, con cobertura positiva, negativa y de borde. El QA Lead revisa, edita y aprueba.
- **IA en el flujo:** scripts Cypress, Playwright y Appium ejecutados en cada commit, con retroalimentación directa al Code Accelerator.
- **Resultados:** 80% menos tiempo en pruebas funcionales · 50% a 70% menos bugs en producción · 10× más rápido el ciclo de detección.
- **Ideal para:** Deploys frecuentes (+1/semana), CI/CD maduro, alta velocidad de iteración.
- **Implementación:** 2 a 4 semanas.

[Conversemos sobre su aseguramiento de calidad](/agendar/?svc=AI%20Quality%20Testing)

<!-- component: value_prop -->
**Eyebrow:** La oferta completa
### Los 4 agentes, un solo ecosistema.
Puede comenzar por el problema de mayor costo con un agente individual. Pero el valor real (y el que reportan nuestros clientes) aparece cuando los cuatro operan de forma orquestada, alimentándose entre sí en cada fase del ciclo.

**Paquete SDLC Completo:** El ciclo de desarrollo completo, cubierto por agentes de IA con supervisión humana en cada fase. Desde la historia de usuario hasta el deploy en producción: Business Analyst, Code Accelerators, Quality Guardian y Quality Testing trabajando como un solo sistema, no como cuatro herramientas sueltas. Se suma, como agente complementario, Living Personas para research de producto y UX.

Mismos 4 pasos y 3 KPIs del bloque Paquete SDLC Completo de `/ia-squad/`. Implementación escalonada por fases, con métricas propias desde la semana uno. Sin ruido, con foco en el cuello de botella real.

[Quiero el ecosistema completo](/agendar/?svc=Paquete%20SDLC%20Completo)

<!-- component: table -->
| Agente | Fase SDLC | Ahorro / eficiencia | Impacto clave | Implementación |
|---|---|---|---|---|
| 01 · AI Business Analyst | Requisitos | 70% en análisis y doc. | 35% menos retrabajo | 2 a 4 semanas |
| 02 · AI Code Accelerators | Desarrollo | 35% a 70% en código estándar | 40% a 60% menos boilerplate | 1 a 2 semanas |
| 03 · AI Quality Guardian | Revisión / Arquitectura | 65% detección temprana | 60% menos vulnerabilidades | 1 a 3 semanas |
| 04 · AI Quality Testing | Testing / QA | 80% en pruebas | 50% a 70% menos bugs en prod | 2 a 4 semanas |

<!-- component: cards -->
**Eyebrow:** Antes de implementar
### Cuatro principios para elegir el agente correcto.
1. **Humano en el loop, no fuera:** El agente hace el trabajo repetitivo; el humano aporta el juicio. Amplifica, no reemplaza.
2. **Empieza por el dolor más caro:** Ataca el cuello de botella que más cuesta al negocio en tiempo, dinero o riesgo, no el más interesante.
3. **La calidad de sus datos manda:** Un agente vale lo que valen los datos y sistemas a los que se conecta. Mapee sus fuentes de verdad antes de implementar.
4. **Mide desde el día uno:** Define el éxito antes de implementar. Sin métrica no hay optimización.

<!-- component: case_strip -->
**Eyebrow:** Evidencia, no promesas
### Resultados medidos en clientes reales, no en un laboratorio.
- **Bci Seguros (Chile) · 171 repositorios modernizados con agentes de IA:** Modernización estructural masiva: diagnóstico del stack completo y agentes actuando sobre frontend y backend para estandarizar versiones y generar suites de pruebas. 12 meses reales vs. 24 presupuestados · -50% time-to-market · 2× eficiencia de ejecución.
- **Red Salud (Chile) · Ingeniería aumentada para eliminar cuellos de botella en backend:** Levantamiento del stack y arquetipos, seguido de AI Team Dev en el IDE generando componentes con Spec-Driven Development. +70% time-to-value · -50% tiempos de entrega.
- **BodasMax · Grupo DISTELSA (Guatemala) · Backend complejo delegado a agentes de IA:** Consultoría en dos fases (levantamiento tecnológico y arquitectura de agentes con Spec-Driven Development) para evolucionar la capacidad de entrega. +65% eficiencia de entrega · -40% deuda técnica.

<!-- component: faq -->
**Eyebrow:** Preguntas frecuentes
### Antes de que surjan sus preguntas.
- **¿Los agentes reemplazan a mi equipo de desarrollo?** No. Cada agente amplifica la capacidad del equipo humano sin reemplazarlo. Es Human-in-the-Loop en cada fase: el PO valida el backlog, los devs aprueban el código, el equipo decide qué corregir y el QA Lead aprueba las pruebas. La decisión final siempre es del equipo.
- **¿Podemos empezar con un solo agente?** Sí. Recomendamos empezar por el cuello de botella que represente el mayor costo para su negocio. El valor máximo aparece cuando los cuatro se orquestan, pero cada agente entrega resultados medibles de forma independiente desde la primera implementación.
- **¿Cuánto toma implementar el ecosistema completo?** Cada agente tiene un tiempo de implementación de 1 a 4 semanas según su complejidad. El paquete completo se despliega por fases, priorizando primero el agente que ataca el cuello de botella de mayor costo.
- **¿Con qué stack tecnológico funcionan?** Somos agnósticos al stack. Los agentes se integran con su ecosistema actual (GCP, AWS o Azure; React, Node, Python o Java; Jira, Confluence, Jenkins y SonarQube) sobre los arquetipos que ya utiliza su organización.

<!-- component: cta -->
**Eyebrow:** Por dónde empezamos
### Cuéntenos qué frenó su último lanzamiento.
Le mostramos cómo se vería su SDLC con los agentes correctos en operación, con foco en el cuello de botella real.

[Contáctanos](/agendar/?svc=Agentes%20SDLC) · [Hablar por WhatsApp](https://api.whatsapp.com/send/?phone=56944722979)

---

## Servicio · Ciberseguridad (Certus by Soho)

- **slug:** `/servicios/ciberseguridad/`
- **title:** Ciberseguridad · Soho · Certus by Soho, misión crítica
- **meta-description:** Ciberseguridad de misión crítica construida por quien ya opera la misión crítica: 30 años, +1.520 proyectos, CrowdStrike, Netskope y Kriptos.

<!-- component: hero -->
### Ciberseguridad ejecutiva. No otro integrador más.
Atención directa, sin capas de account management. Portafolio seleccionado por categoría, implementación ágil y 100% enfocado en la Ley 21.663 / ANCI.

*Tags: Business First · AI Driven · Defensa continua*

<!-- component: value_prop -->
**Eyebrow:** La tensión
### El riesgo ya no es un incidente aislado. Es un golpe directo al negocio.
Chile registró 27,6 millones de intentos de ciberataque en 2025 y un alza de 64,4% en fraude interanual, la más alta en 12 años. En LATAM, el promedio semanal de ataques supera en 41% al promedio global. Ya no es un riesgo técnico aislado: es pérdida financiera, continuidad operativa y cumplimiento regulatorio, todo al mismo tiempo.

<!-- component: cards -->
**Eyebrow:** Modelo de servicio
### Tres formas de trabajar, la misma lógica comercial de siempre.
- **One Shot · Diagnóstico acotado:** Descubrimiento de superficie de exposición, auditoría de clasificación de datos con Kriptos y evaluación puntual de postura de endpoint y red.
- **Recurrente · Operación continua:** Monitoreo y respuesta gestionada sobre CrowdStrike y Netskope, mediante squads dedicados, con la misma lógica de Célula Digital de Soho.
- **Grandes proyectos · Implementación integral:** Arquitectura completa (endpoint + red + datos) en procesos de cumplimiento regulatorio o migración segura a gran escala.

<!-- component: steps -->
**Eyebrow:** Cómo trabajamos
### Cuatro pasos, sin ceremonia de más.
1. **Diagnóstico:** Mapeo de superficie de exposición real, no de checklist.
2. **Priorización de negocio:** Cada hallazgo se ordena por impacto financiero y operacional, no por severidad técnica aislada.
3. **Remediación o defensa continua:** Según la modalidad contratada (One Shot o Recurrente).
4. **Medición:** Reporte con evidencia: tiempo de detección, tiempo de respuesta, superficie reducida.

<!-- component: cards -->
**Eyebrow:** Las tres capas
### Endpoint, red y dato. Donde realmente ocurre el incidente.
No vendemos herramientas sueltas. Tres tecnologías líderes, cada una dueña de su categoría, cierran el mapa completo de exposición de un negocio.
- **CrowdStrike:** Endpoint, threat intelligence y respuesta a incidentes. Detecta cuando algo ya está adentro.
- **Netskope:** SASE / CASB. Controla por dónde entra y sale la información en red y nube.
- **Kriptos:** Clasificación de datos con IA, origen LATAM. Responde qué datos importan de verdad.

<!-- component: cards -->
**Eyebrow:** Capa complementaria
### Siete especialistas más. Una sola capa de defensa.
Endpoint, red y datos cierran el mapa principal. Correo, ransomware, control industrial, criterio humano e identidad digital son parte del mismo perímetro: los cubrimos con un portafolio seleccionado, no con un integrador que revende de todo.
- **Proofpoint:** Seguridad de correo y riesgo humano.
- **Rubrik:** Resiliencia y recuperación ante ransomware.
- **Claroty:** Seguridad OT / control industrial.
- **KnowBe4:** Concientización y phishing simulado.
- **Aiuken Cybersecurity:** MDR y SOC gestionado 24/7 (grupo Allurity).
- **VU:** Identidad digital y prevención de fraude.
- **Inside Security:** Ethical hacking y cumplimiento local.
- **Omnix:** Cognición operacional.

> Pendiente: el título dice "Siete especialistas" pero el sitio muestra 8 tarjetas. Ver changelog.

<!-- component: value_prop -->
**Eyebrow:** Dónde jugamos
### Las mismas industrias donde ya construimos.
Banca y Fintech · Seguros y Salud · Retail y E-commerce · Gobierno · Telecomunicaciones

No entramos a defender industrias nuevas. Entramos a defender industrias que llevamos 30 años construyendo.

<!-- component: value_prop -->
**Eyebrow:** El diferenciador
### No vendemos una herramienta más. Entendemos el sistema que defendemos porque probablemente lo construimos nosotros.
La mayoría de los proveedores de ciberseguridad entran a un sistema que no conocen y lo auditan desde afuera. Soho lleva 30 años y más de 1.520 proyectos construyendo, desde adentro, los sistemas de misión crítica de la banca, el retail y el gobierno de LATAM.

<!-- component: cta -->
### Los ciberataques no avisan. Tu continuidad operativa tampoco puede esperar.
[Contáctanos](/agendar/?svc=Ciberseguridad)

---

## Servicio · Diseño de Experiencia: Soho Studio

- **slug:** `/servicios/diseno-de-experiencia-soho-studio/`
- **title:** Diseño de Experiencia: Soho Studio · Soho · UX/UI y User Research
- **meta-description:** Soho Studio: investigación con usuarios reales, arquitectura de información y diseño visual, empaquetados en productos concretos. Desde un test de usabilidad en días hasta un equipo de diseño a demanda.

<!-- component: hero -->
### Diseño de Experiencia: Soho Studio.
El estudio de Diseño de Experiencia de Soho, en formato de producto.

Diseñar sin datos ni investigación es solo opinar. Soho Studio empaqueta la investigación con usuarios reales, la arquitectura de información y el diseño visual en productos concretos, con alcance y tiempos definidos desde el primer contacto, no una propuesta a medida que toma semanas en llegar.

*Tags: Producto, no propuesta · Research real · IA aplicada al diseño*

<!-- component: cards -->
**Eyebrow:** Modelo de servicio
### Once productos, tres formas de trabajar con Soho Studio.
Cada producto agrupa investigación, arquitectura de información, contenido y diseño visual; no se compran por separado.

#### Productos de entrada · Diagnóstico y validación, en días, no en meses.
- **Test de Usabilidad Express:** Meses discutiendo opiniones sin datos reales: evidencia accionable con usuarios, en días. → evidencia en días, no en meses
- **UX Audit de Conversión:** Se pierde venta en checkout o formularios: un mapa flash de heurísticas y WCAG para destrabarla. → destraba ventas perdidas
- **Soho Sprint (5 días):** Exceso de reuniones sin decisión: alineación, prototipo y validación en una semana. → decisión en una semana
- **Prototipado Rápido con IA:** Necesitas mostrar algo tangible al directorio, ya: un prototipo navegable, listo para pitchear. → listo para pitchear
- **Auditoría GEO:** ChatGPT, Gemini o Claude están recomendando a la competencia: un reporte con los ajustes para aparecer tú. → visibilidad en ChatGPT, Gemini y Claude

#### Productos recurrentes · Diseño e investigación, funcionando todo el mes.
- **Retainer de Diseño:** Faltan manos para diseñar y reclutar toma meses: una bolsa de horas flexible con talento a demanda. → talento a demanda, sin contratar
- **Research Continuo:** Reclutar toma semanas y los datos llegan tarde: panel propio de usuarios, procesado con IA. → datos a tiempo, no tarde
- **Gobierno de Design System:** El diseño se fragmenta al pasar a desarrollo: mantenimiento y revisión de código en vivo. → el diseño no se fragmenta
- **Monitoreo Integral (UX + GEO):** Se mide la experiencia tarde y se pierde autoridad: tableros de conversión y de presencia en motores de IA, juntos. → conversión y presencia en IA, juntos

#### Servicios nativos de IA · IA aplicada al equipo de diseño.
- **Diagnóstico y Roadmap IA:** El directorio pide IA pero no hay por dónde partir: un plan de adopción con casos de negocio reales. → un plan, no una promesa
- **Agentes IA a la Medida:** El talento senior gasta horas en tareas repetitivas: IA exclusiva, como un revisor de accesibilidad o de tono. → menos horas en tareas repetitivas

<!-- component: value_prop -->
**Eyebrow:** Objetivo principal
### Customer Journey sin fricciones.
Estructurar el camino del cliente de punta a punta, garantizando una interacción libre de fricciones bajo un enfoque Business-First, ahora con productos que puedes pedir por nombre.
- **Duración:** Desde días (productos de Soho Studio) hasta 3 a 6 meses en proyectos a medida, según el alcance.
- **Modalidad:** Producto de Soho Studio (ver arriba) o proyecto a medida para alcances mayores: migraciones completas, rediseños regionales o programas multi-equipo.

<!-- component: case_strip -->
**Eyebrow:** Casos de éxito
### Experiencia que mueve indicadores.
- **BBVA (Chile) · Backoffice Cliente 360°:** Ecosistema que centraliza plataformas legadas en una interfaz única para los ejecutivos de atención. +95% capacidad de atención · 40% más eficiencia interna.
- **Bupa (Chile) · App del asegurado:** Reembolsos con cámara y telemedicina, simplificados a partir de research aplicado sobre momentos de dolor reales. +55% adopción móvil · -30% errores en reembolsos.
- **Zurich (Chile) · App para Apple Watch:** Síntesis extrema de información de seguros y asistencias para acceso inmediato en wearables. +12 pts NPS digital · 100% uptime.

[Ver más casos de éxito](/casos-de-exito/)

<!-- component: cta -->
### ¿Qué producto de Soho Studio necesitas primero?
[Contáctanos](/agendar/?svc=Diseño%20de%20Experiencia)

---

## Servicio · Staffing · Talent as a Service

- **slug:** `/servicios/talent-as-a-service/`
- **title:** Talent as a Service · Soho · Talento técnico especializado
- **meta-description:** Talento digital validado por 30 años de proyectos críticos en banca, retail y telco, disponible en días, no semanas.

<!-- component: hero -->
### Staffing · Talent as a Service.
El talento correcto, en el momento preciso, aumentado por IA.

El reclutamiento técnico largo e impreciso paraliza proyectos críticos. Conectamos a tu organización de manera inmediata con el 3% de especialistas digitales de LATAM ya validados por 30 años de proyectos críticos en banca, retail y telco, mitigando los riesgos tradicionales de contratación directa a través de nuestro selecto Hub de expertos.

<!-- component: cards -->
### Líneas de especialidad
- **Freelance Hub:** Acceso y asignación de capacidades temporales gestionadas desde nuestra selecta red de profesionales validados.
- **Executive & Critical Hunting:** Búsqueda, evaluación técnica y reclutamiento especializado para posiciones críticas y de liderazgo que tu organización requiere incorporar a su planta permanente.
- **Talento ad-hoc:** Selección de perfiles con habilidades hiper-específicas adaptados de forma exacta al desafío del cliente.

<!-- component: value_prop -->
**Eyebrow:** Objetivo principal
### El talento correcto, en el momento preciso.
Conectar a las organizaciones con el talento digital de élite que necesitan, bajo un formato dinámico, flexible y con mitigación de riesgos de contratación.
- **Duración:** Contratos flexibles de contratación externa desde los 3 meses en adelante.
- **Modalidad:** Asignación dedicada de perfiles con soporte y respaldo operacional de Soho.

<!-- component: cards -->
**Eyebrow:** Te garantizamos
- **¡Perfiles críticos cubiertos en días, no semanas!** En 2 días, desde que entendemos tu necesidad, te conectamos con el talento que necesitas.
- **Talento que evoluciona con tu negocio.** Upskilling constante y adaptable según los desafíos emergentes que nos encontremos en tus proyectos.
- **¿Continuidad operativa desde staffing? Sí, se puede.** Cobertura, desde nuestra fábrica, con perfiles calificados para ausencias programadas (vacaciones) o emergentes (licencias).
- **Talento + Gen AI = mayor productividad.** Habilitamos en herramientas Gen AI y principales casos de uso aplicados: test unitarios, documentación de código, pruebas, debugging y detección de errores, migraciones, etc.

<!-- component: quiz -->
**Eyebrow:** Encuentra tu talento
### ¿Qué talento necesita tu equipo?
Seis preguntas, dos minutos. Al final conectamos tu búsqueda con el agente de IA que ya trabaja, todos los días, junto al rol que necesitas.
1. ¿A quién te gustaría incorporar? *
2. Para empezar, cuéntanos cómo contactarte: email (opcional), nombre de la empresa (opcional), nombre de contacto *, teléfono *, aceptación de Términos y Condiciones y Política de Privacidad *
3. ¿Por cuánto tiempo necesitas el talento? * (3 meses · 6 meses · 12 meses · Más de 12 meses)
4. ¿Qué skills te gustaría ver en tu nueva incorporación? *
5. ¿Cuándo necesitas que el talento comience? * (Inmediatamente · Dentro de 1 mes · Dentro de 3 meses · Dentro de 6 meses · Dentro de 12 meses · Aún no lo decido)
6. ¿Qué modalidad de servicio necesitas? * (Presencial · Remoto · Híbrido)

[Encontrar talento] → [Ver perfiles disponibles](#perfiles)

<!-- component: steps -->
**Eyebrow:** Cómo funciona
### De la necesidad al equipo trabajando, sin fricción.
Un proceso de tres pasos donde nuestros propios agentes de IA aceleran cada etapa, sin reemplazar el criterio humano que decide quién entra a tu equipo.
1. **Conversamos · Cuéntanos tu desafío de negocio:** Un especialista de Soho entiende el contexto: objetivo, stack, plazos y cultura del equipo que vas a incorporar. *AI Business Analyst convierte esa conversación en criterios de búsqueda claros en horas, no semanas.*
2. **Match · Te presentamos talento validado:** Filtramos desde nuestro Hub de especialistas ya evaluados en +1.520 proyectos reales, no currículums sin probar. *AI Talent Matcher cruza skills, disponibilidad y fit cultural; un humano de Soho revisa y aprueba cada shortlist antes de enviarla.*
3. **A bordo · Empieza a trabajar, con respaldo:** Prueba al equipo con contratos flexibles desde 3 meses. Soho respalda la operación: pagas solo si el fit es real. *Human in the loop: cada entrega crítica pasa por revisión humana antes de avanzar, con o sin IA en el flujo.*

<!-- component: cards -->
**Eyebrow:** Perfiles disponibles
### Talento real, aumentado por agentes de Soho.
Así se ve un perfil dentro de nuestro Hub: validado técnicamente, con historial en proyectos críticos, y con el agente de IA que ya lo acompaña en su trabajo diario.

<!-- component: quote -->
El mismo criterio de arquitecto senior que revisa cada pull request es el que filtra al especialista correcto antes de que llegue a tu equipo.
*Doctrina Soho: IA como capa transversal*

<!-- component: cards -->
**Eyebrow:** Por qué Soho
### Rigor de 30 años. Velocidad de hoy.
No llegamos a la inteligencia artificial probándola por primera vez. Llegamos habiendo vivido cada cambio tecnológico anterior en la banca, el retail y la telco más exigentes de LATAM.
- **Aceleración real:** Copilotos y flujos agénticos propios aceleran el ciclo de entrega entre 30% y 50%, con evidencia de proyecto, no de laboratorio.
- **Human in the loop:** En cada flujo donde interviene la IA hay un punto de revisión humana antes de avanzar. Es la firma que hace que lo automatizado también sea responsable.
- **Talento validado, no promesas:** Cada especialista de nuestro Hub fue puesto a prueba en proyectos reales de misión crítica antes de llegar a tu shortlist.

<!-- component: case_strip -->
**Eyebrow:** Casos de éxito
### Talento que se integra, no que reemplaza.
- **MetLife (Chile) · Portal Transaccional de Intermediarios:** Operamos como Fábrica Experta de Research y Diseño UX integrada al equipo del cliente para diseñar el ecosistema de autoatención. +60% autoatención · -40% carga en soporte.
- **Isapre CruzBlanca (Chile) · Sitio Transaccional CruzBlanca:** Fábrica Experta de ciclo completo (Research, UX/UI, Frontend) integrada como extensión del equipo interno. 24/7 disponibilidad transaccional · +45% autoatención.
- **ASSA Seguros (6 países) · Capa de experiencia del Core de Seguros:** Fábrica Experta integral con Design System y Frontend, operando con estándares unificados en toda la región. 6 países impactados.

[Ver más casos de éxito](/casos-de-exito/)

<!-- component: cta -->
### ¿Qué perfil necesitas incorporar?
[Contáctanos](/agendar/?svc=Staffing%20·%20Talent%20as%20a%20Service)

---

## Servicio · Software Factory

- **slug:** `/servicios/software-factory/`
- **title:** Software Factory · Soho · Ingeniería aumentada por IA
- **meta-description:** Ingeniería front y back amplificada por squads híbridos y agentes de IA nativos en el IDE. Contratos desde 3 meses.

<!-- component: hero -->
### Software Factory.
Ingeniería de software de élite construida para escalar sin romperse.

Lanzar software inestable al mercado cuesta reputación y millones en soporte técnico correctivo. Nuestra fábrica tradicional opera bajo los estándares de ingeniería más rigurosos de la industria, amplificando la capacidad de tu equipo técnico con perfiles especializados en arquitecturas modernas, APIs eficientes y código limpio.

<!-- component: cards -->
### Líneas de especialidad
- **Desarrollo Full-Stack:** Ingeniería especializada tanto en Front-End como en Back-End & APIs eficientes.
- **Arquitecturas Modernas:** Aplicaciones nativas e híbridas junto con implementación de Micro-Frontends para escalar equipos.
- **QA Automatizado:** Aseguramiento de calidad con pruebas automáticas integradas en el ciclo de entrega.
- **Soporte & Ciclo de Vida:** Desarrollo continuo de nuevos productos, soporte correctivo/evolutivo y mantención de plataformas de misión crítica.

<!-- component: value_prop -->
**Eyebrow:** Objetivo principal
### Código robusto, seguro y escalable.
Amplificar la capacidad de construcción de código de las organizaciones, transformando ideas de negocio en realidades de software robustas, seguras y escalables.
- **Duración:** Contratos flexibles desde 3 meses en adelante.
- **Modalidad:** Principalmente Time & Material, con integración de perfiles ad-hoc al equipo del cliente.

<!-- component: case_strip -->
**Eyebrow:** Casos de éxito
### Código que escala sin caerse.
- **Hites (Chile) · Estabilidad en CyberDay:** Migración a IaC con pipelines CI/CD automatizados para erradicar caídas en peaks de tráfico. 99,9% uptime en campañas · 2× time-to-market.
- **Suzuki / Derco (Chile) · Preventa Online Jimny:** Primer eCommerce de reserva de autos de LATAM, con arquitectura de alta disponibilidad para demanda masiva. Sold-out total en 4 hrs · 0% fricción transaccional.
- **Solventa · Cruz Verde (Chile) · Onboarding Digital Spin:** Fábrica de desarrollo para enrolamiento y validación biométrica online, pausada por dependencia de un proveedor externo. -50% fricción.

[Ver más casos de éxito](/casos-de-exito/)

<!-- component: cta -->
### ¿Qué necesitas construir primero?
[Contáctanos](/agendar/?svc=Software%20Factory)

---

## Servicio · Arquitectura & DevOps

- **slug:** `/servicios/arquitectura-cloud/`
- **title:** Arquitectura & Cloud · Soho · Migración y DevOps multi-cloud
- **meta-description:** Arquitecturas multi-cloud estables y seguras, con despliegue continuo para reducir el Time-to-Market.

<!-- component: hero -->
### Arquitectura & DevOps.
La infraestructura que sostiene tu agilidad técnica y la resiliencia de tu operación.

Para un CTO, un fallo en producción o una migración defectuosa a la nube significan pérdidas operativas devastadoras. Diseñamos arquitecturas multi-cloud estables, escalables y seguras, automatizando el despliegue continuo para reducir tu Time-to-Market drásticamente.

<!-- component: cards -->
### Líneas de especialidad
- **DevOps:** Automatización de tuberías de integración y despliegue continuo (CI/CD) para acelerar el Time-to-Market.
- **Multi-Cloud & Journey to Cloud:** Estrategia, migración y optimización de costos en nubes públicas e híbridas (AWS, Azure, GCP).
- **Arquitectura Empresarial:** Alineación de la infraestructura técnica de TI con la estrategia de negocio para mitigar obsolescencias.

<!-- component: value_prop -->
**Eyebrow:** Objetivo principal
### Escalar sin interrumpir la operación.
Estructurar sistemas de TI estables, seguros y con la capacidad de escalar de manera transparente en la nube sin interrumpir la operación corporativa.
- **Duración:** De 3 a 6 meses, según alcance del diagnóstico y la migración.
- **Modalidad:** Proyectos bajo modalidad de productos y servicios.

<!-- component: case_strip -->
**Eyebrow:** Casos de éxito
### Infraestructura que no se cae.
- **Gasco (Chile) · Arquitectura Cloud & DevOps en AWS:** Infraestructura elástica en AWS con pipelines automatizados para estabilidad total en periodos estacionales. 100% continuidad operativa · -25% costos de infraestructura.
- **Solventa (Chile) · Arquitectura DevOps & Cloud en GCP:** Migración de arquitectura legacy a GCP con CI/CD y análisis de código para escalar sin caídas. 99,9% uptime · -35% eficiencia IT.
- **Antel (Uruguay) · Ecommerce & Canales Digitales:** Infraestructura de alta disponibilidad para soportar tráfico nacional en lanzamientos masivos. +40% ventas online.

[Ver más casos de éxito](/casos-de-exito/)

<!-- component: cta -->
### ¿Qué carga movemos a la nube?
[Contáctanos](/agendar/?svc=Arquitectura%20%26%20devops)

---

## Servicio · Consultoría Estratégica

- **slug:** `/servicios/consultoria-estrategica/`
- **title:** Consultoría Estratégica · Soho · Roadmaps de madurez digital
- **meta-description:** Roadmaps de transformación ágil orientados al negocio, no reportes que terminan archivados. Proyectos de 3 a 6 meses.

<!-- component: hero -->
### Consultoría Estratégica.
La transformación no es un destino tecnológico; es una ventaja competitiva continua.

Muchas consultoras entregan reportes estáticos que terminan archivados. En Soho, diseñamos roadmaps de transformación ágil orientados al negocio. Conectamos la cultura de tu organización con metodologías modernas, asegurando que cada dólar invertido en tecnología acelere la agilidad operativa, devuelva valor financiero real y mitigue la obsolescencia corporativa.

<!-- component: cards -->
### Líneas de especialidad
- **Estrategia Digital:** Creación de roadmaps evolutivos, definición de estrategias de negocio y transferencia de capacidades/capacitaciones.
- **Evaluación de Madurez:** Modelos de madurez digital para entender el estado actual y potencial del negocio.
- **Discoveries en General:** Procesos de inmersión y descubrimiento para validar hipótesis antes de construir.
- **Open Innovation & Venture Clients:** Programas de innovación abierta para conectar la corporación con ecosistemas de startups y acelerar soluciones.
- **Oficina de Valor (PMO):** Estructuración de gobernanza ágil para asegurar el cumplimiento de hitos y la entrega de valor constante.
- **Business Agility & Change Management:** Gestión del cambio y escalado de agilidad organizativa para flexibilizar la operación.

<!-- component: value_prop -->
**Eyebrow:** Objetivo principal
### Consultoría a medida.
Definir estrategias sólidas y acompañar la transformación digital de equipos y negocios para asegurar su crecimiento y adaptabilidad, mediante un diagnóstico profundo y un plan de acción accionable.
- **Duración:** De 3 a 6 meses, según el alcance acordado.
- **Modalidad:** Proyectos bajo modalidad de productos y servicios.

<!-- component: case_strip -->
**Eyebrow:** Casos de éxito
### Consultoría con resultado medible.
- **Banco Azteca (México) · Madurez de Diseño & DesignOps:** Diagnóstico de capacidades y reestructuración por customer journeys para escalar la práctica de diseño. 2 fases: diagnóstico + implementación DesignOps.
- **U. San Sebastián (Chile) · Célula Tecnológica de Alto Rendimiento:** Adopción acelerada de Ellucian Ethos mediante coaching técnico y transferencia progresiva de conocimiento. 30 días: nuevos talentos operativos · 4 meses: autonomía operativa.
- **Bci Seguros (Chile) · Modernización de 20 repositorios:** Diagnóstico de stack tecnológico y diseño de agentes de IA para migración y estandarización de código. 20 repositorios modernizados.

[Ver más casos de éxito](/casos-de-exito/)

<!-- component: cta -->
### ¿Qué estrategia diseñamos primero?
[Contáctanos](/agendar/?svc=Consultoría%20Estratégica)

---

## Servicio · Datos & Analítica

- **slug:** `/servicios/datos-analitica/`
- **title:** Datos & Analítica · Soho · De la recolección a la decisión
- **meta-description:** Gobernanza de datos, analítica predictiva y prescriptiva para convertir información en decisiones de negocio.

<!-- component: hero -->
### Datos & Analítica.
Transforma la acumulación pasiva de datos en decisiones estratégicas activas.

Los datos sin gobierno ni modelos predictivos son solo ruido que genera costos de almacenamiento. Ayudamos a tu organización a estructurar su gobernanza, limpiar sus silos de información y desplegar modelos analíticos avanzados, desde entender qué pasó hasta anticipar el comportamiento futuro.

<!-- component: cards -->
### Líneas de especialidad
- **Estrategia, Explotación & Data Governance:** Definición de políticas del dato, calidad de información y democratización interna.
- **Analítica Avanzada:** Modelado predictivo para anticipar comportamientos y analítica prescriptiva para recomendar acciones de negocio.
- **Monetización del Dato:** Estrategia integral para capitalizar y generar nuevas líneas de ingresos a partir de los datos históricos del negocio.
- **Centros de Excelencia de Datos (CoE):** Células dedicadas que cruzan las necesidades de negocio con capacidades analíticas avanzadas.

<!-- component: value_prop -->
**Eyebrow:** Objetivo principal
### Del dato a la decisión.
Construir arquitecturas, gobernanza y modelos de datos para extraer conocimiento accionable que impulse la toma de decisiones estratégicas.
- **Duración:** Desde 3 meses en adelante, adaptado al roadmap de madurez analítica.
- **Modalidad:** Proyectos bajo modalidad de productos y servicios.

<!-- component: case_strip -->
**Eyebrow:** Casos de éxito
### Datos que guían la decisión.
- **Transbank (Chile) · Portal B2B de Gestión de Comercios:** Arquitectura de información que jerarquiza datos financieros críticos y flujos de caja para conciliación autónoma. -45% consultas al call center.
- **Banco General (Panamá) · Dashboard Ejecutivo "Stella":** Orquestación visual de 25 plataformas legadas en una Ficha Única de Cliente para venta cruzada y gestión de metas. 25 plataformas integradas · -50% tiempo de respuesta.
- **Zurich (Chile) · Dashboard de Ahorro e Inversiones:** Vista consolidada de pólizas, ahorro previsional e inversiones para decisiones sin fricción. +65% autoatención · +15 pts NPS digital.

[Ver más casos de éxito](/casos-de-exito/)

<!-- component: cta -->
### ¿Qué decisión aceleramos con datos?
[Contáctanos](/agendar/?svc=Datos%20%26%20Analítica)

---

## Servicio · Proyectos End-to-End

- **slug:** `/servicios/proyectos-end-to-end/`
- **title:** Proyectos End-to-End · Soho · Productos digitales de punta a punta
- **meta-description:** Diseño, desarrollo y lanzamiento de productos digitales de punta a punta, con foco en conversión y retención.

<!-- component: hero -->
### Proyectos End-to-End.
Las interfaces hermosas atraen; las experiencias sin fricción facturan.

El éxito comercial de un producto digital se define en los primeros tres segundos de interacción de un usuario. Diseñamos, testeamos y materializamos experiencias de alto impacto de punta a punta: portales, aplicaciones y sistemas transaccionales que guían al usuario hacia la conversión.

<!-- component: cards -->
### Líneas de especialidad
- **Productos Digitales & MVPs:** Concepción y desarrollo rápido de Productos Mínimos Viables para pruebas en mercado real.
- **Sistemas de Diseño:** Construcción de librerías de componentes reutilizables (UI) que agilizan el desarrollo y garantizan consistencia de marca.
- **Rediseño de Canales:** Evolución y modernización de portales transaccionales, apps móviles y canales corporativos.

<!-- component: value_prop -->
**Eyebrow:** Objetivo principal
### Experiencias que mueven la aguja.
Diseñar y materializar experiencias digitales memorables de alto impacto que aseguren la retención del usuario y cumplan objetivos de negocio.
- **Duración:** Flexible, típicamente de 2 a 6 meses según complejidad.
- **Modalidad:** Proyectos de alcance cerrado o hitos evolutivos bajo modalidad de productos y servicios.

<!-- component: case_strip -->
**Eyebrow:** Casos de éxito
### Productos que lanzan y escalan.
- **Derco · Inchcape (4 países) · Marketplace Regional Automotriz:** Product Squad end-to-end que transformó sitios informativos en un marketplace unificado en cuatro países. +10.000% conversiones.
- **UNAB (Chile) · Plataforma MOL (Matrícula Online):** Digitalización completa del proceso de matrícula, simulación de aranceles, firma de contratos y pago en línea. 100% matrículas online.
- **Civitatis (España) · Portal Global de Reservas:** Renovación integral del checkout y la búsqueda para mantener el liderazgo global en reservas de tours. +25% conversión.

[Ver más casos de éxito](/casos-de-exito/)

<!-- component: cta -->
### ¿Qué producto lanzamos primero?
[Contáctanos](/agendar/?svc=Proyectos%20End-to-End)

---

<!-- ============================================================ -->
<!-- PÁGINA 3 · INDUSTRIAS                                        -->
<!-- ============================================================ -->

# Industrias

- **slug:** `/industrias/`
- **title:** Industrias · Soho · Banca, retail, seguros y telco
- **meta-description:** Tres décadas modelando la experiencia digital de las industrias más reguladas de LATAM: banca, retail, seguros, telco, energía y gobierno.

<!-- component: hero -->
**Eyebrow:** Industrias
## Conocemos tu industria por dentro.
La rigurosidad no se improvisa. Tres décadas abordando sistemas legacy en banca, retail y telecomunicaciones nos permiten entrar a cada sector con método, contexto regulatorio y predictibilidad desde el primer día.

<!-- component: cards -->
1. **Banca y Finanzas:** Originación digital · backoffice 360° · onboarding biométrico · banca conversacional
2. **Retail y E-commerce:** Omnicanalidad · estabilidad en peaks · conversión móvil
3. **Seguros y Salud:** Autoatención · reembolsos · telemedicina · portales B2B
4. **Telecomunicaciones:** Funnels predictivos · venta convergente · multiplataforma
5. **Energía:** Continuidad operativa · DevOps administrado · escalado elástico
6. **Gobierno y Educación:** Compras públicas · accesibilidad · captación educativa

*Cada página de industria cierra con el mismo CTA:* "Lleva tu industria a resultados medibles." [Contáctanos](/agendar/?svc=<industria>)

---

## Industria · Banca y Finanzas

- **slug:** `/industrias/banca-y-finanzas/`
- **title:** Banca y Finanzas · Soho · Originación digital con IA
- **meta-description:** Flujos de originación sin fricción, backoffice unificado y biometría real. Casos con BBVA, Creditel y Banco Atlántida.

<!-- component: hero -->
### Cada minuto de fricción es un cliente que no se origina.
Treinta años operando en banca nos enseñaron que la confianza se pierde en un solo trámite fallido. Aplicamos el mismo rigor con el que modernizamos bancos regionales completos a cada flujo de originación, onboarding y atención: biometría real, validación en tiempo real contra bases bancarias y una IA que acelera sin nunca ceder el control humano en decisiones críticas de riesgo.

<!-- component: case_strip -->
- **Creditel (Uruguay) · Originación 100% digital:** Enrolamiento biométrico con OCR integrado a bases bancarias en tiempo real, eliminando la presencialidad en sucursales. 0% fraude detectado · 85% adopción móvil año 1.
- **BBVA (Chile) · Backoffice Cliente 360°:** Ecosistema que centraliza plataformas legadas en una interfaz única para los ejecutivos de atención. +95% capacidad de atención · 40% más eficiencia interna.
- **Banco Atlántida (El Salvador) · App ONE:** Onboarding frictionless con biometría acoplada al motor de riesgo del banco, captando al segmento joven sin sucursales. <5 min onboarding digital · -40% CAC.

---

## Industria · Retail y E-commerce

- **slug:** `/industrias/retail-ecommerce/`
- **title:** Retail y E-commerce · Soho · Estabilidad en peaks y conversión
- **meta-description:** Infraestructura elástica y omnicanalidad real para que el día de mayor tráfico sea el más estable. Casos con Hites y Parque Arauco.

<!-- component: hero -->
### Un CyberDay caído no se recupera.
En retail el negocio se juega en picos de segundos: un CyberDay, un lanzamiento, un Black Friday. Nuestra experiencia modernizando arquitecturas de alta disponibilidad para las cadenas más grandes de la región nos enseñó a diseñar para el peak, no para el promedio: infraestructura elástica, checkout sin fricción y omnicanalidad real entre tienda física y digital.

<!-- component: case_strip -->
- **Hites (Chile) · Estabilidad en CyberDay:** Migración a IaC con pipelines CI/CD automatizados para erradicar caídas en peaks de tráfico. 99,9% uptime en campañas · 2× time-to-market.
- **Parque Arauco (Chile) · Arauco Pick-up & Delivery:** Plataforma de orquestación logística que conecta la compra online con la bodega del retail en tiempo real. <3 min por retiro · +22% satisfacción cliente.
- **Suzuki / Derco (Chile) · Preventa Online Jimny:** Primer eCommerce de reserva de autos de LATAM, con arquitectura de alta disponibilidad para demanda masiva. Sold-out total en 4 hrs · 0% fricción transaccional.

---

## Industria · Seguros y Salud

- **slug:** `/industrias/seguros-salud/`
- **title:** Seguros y Salud · Soho · Autoatención, reembolsos y portales B2B
- **meta-description:** Portales, apps y wearables que los asegurados adoptan de verdad. Casos con Bupa, Metlife y Zurich.

<!-- component: hero -->
### La autoatención empieza donde termina la ansiedad.
Un asegurado que llama para pedir un reembolso ya está frustrado. Diseñamos para eliminar esa llamada: research profundo de momentos de dolor real, captura de documentos médicos vía cámara, telemedicina integrada y datos previsionales protegidos con el mismo rigor que exige la industria financiera, porque en salud cada segundo de fricción cuesta confianza.

<!-- component: case_strip -->
- **Bupa (Chile) · App del asegurado:** Reembolsos con cámara y telemedicina, simplificados a partir de research aplicado sobre momentos de dolor reales. +55% adopción móvil · -30% errores en reembolsos.
- **Zurich (Chile) · App para Apple Watch:** Síntesis extrema de información de seguros y asistencias para acceso inmediato en wearables. +12 pts NPS digital · 100% uptime.
- **Isapre CruzBlanca (Chile) · Sitio Transaccional CruzBlanca:** Arquitectura transaccional limpia para bonos, reembolsos y licencias, con validación en tiempo real. 24/7 disponibilidad transaccional · +45% autoatención.

---

## Industria · Telecomunicaciones

- **slug:** `/industrias/telecomunicaciones/`
- **title:** Telecomunicaciones · Soho · Venta convergente online
- **meta-description:** Funnels predictivos y venta convergente online sin ejército de televentas. Casos con Cable Onda/Tigo y Antel.

<!-- component: hero -->
### Vender convergencia sin perder al usuario en el camino.
Explicar un plan convergente en una pantalla móvil, sin perder al usuario antes del pago, es un problema de diseño tanto como de infraestructura. Combinamos Diseño Orientado a la Conversión con arquitecturas capaces de absorber picos de tráfico nacional, para que la venta digital deje de depender del canal telefónico.

<!-- component: case_strip -->
- **Cable Onda (Panamá) · ONEtv:** Landings predictivas y flujos de selección de planes adaptados al comportamiento del usuario, sin asistencia telefónica. +45% ventas web · -20% bounce rate.
- **Antel (Uruguay) · Ecommerce & Canales Digitales:** Optimización del embudo de ventas de planes y dispositivos para soportar lanzamientos masivos nacionales. +40% ventas online.
- **MetLife (Chile) · Portal Transaccional de Intermediarios:** Centralización de siniestros, endosos y estados de cuenta en una interfaz robusta de autoatención. +60% autoatención · -50% tiempos de gestión.

---

## Industria · Energía

- **slug:** `/industrias/energia/`
- **title:** Energía · Soho · Continuidad operativa y DevOps administrado
- **meta-description:** Estabilidad de plataformas logísticas críticas en picos estacionales de demanda. Caso con Gasco.

<!-- component: hero -->
### La demanda estacional no avisa.
La distribución de energía no tolera caídas en temporada alta: cada minuto de plataforma inestable es pedido perdido y reputación dañada. Diseñamos infraestructura elástica que escala automáticamente según la carga real del negocio, con pipelines de despliegue automatizados que eliminan el error humano en producción.

<!-- component: case_strip -->
- **Gasco (Chile) · Arquitectura Cloud & DevOps en AWS:** Infraestructura elástica en AWS con pipelines automatizados para estabilidad total en periodos estacionales. 100% continuidad operativa · -25% costos de infraestructura.
- **Solventa (Chile) · Arquitectura DevOps & Cloud en GCP:** Migración de arquitectura legacy a GCP con CI/CD y análisis de código para escalar sin caídas. 99,9% uptime · -35% eficiencia IT.
- **Bci Seguros (Chile) · Modernización de 20 repositorios:** Agentes de IA para migración y estandarización de código a escala, reduciendo deuda técnica crítica. 20 repositorios modernizados.

---

## Industria · Gobierno y Educación

- **slug:** `/industrias/gobierno-educacion/`
- **title:** Gobierno y Educación · Soho · Accesibilidad y compras públicas
- **meta-description:** Plataformas transaccionales del sector público simplificadas y portales educativos convertidos en motores de matrícula.

<!-- component: hero -->
### Transparencia total, cero excusas.
Los portales de compras públicas y matrícula estudiantil exigen un estándar distinto: cada dato debe ser trazable, cada flujo debe cumplir accesibilidad estatal, y cada trámite complejo tiene que sentirse simple para miles de proveedores o estudiantes que no tienen margen de error. Aplicamos el mismo rigor de misión crítica que usamos en banca a la gestión pública y educativa.

<!-- component: case_strip -->
- **ChileCompra (Chile) · Dirección de Compras Públicas:** Simplificación de flujos legales críticos bajo estándares internacionales de accesibilidad estatal. -30% fricción administrativa · 100% transparencia.
- **Perú Compras (Perú) · Catálogo Electrónico de Acuerdos Marco:** Ecosistema de comparación automatizada de ofertas para compras públicas directas y transparentes. 100+ categorías gestionadas.
- **UNAB (Chile) · Plataforma MOL (Matrícula Online):** Digitalización completa del proceso de matrícula, simulación de aranceles, firma de contratos y pago en línea. 100% matrículas online.

---

<!-- ============================================================ -->
<!-- PÁGINA 4 · CASOS DE ÉXITO                                    -->
<!-- ============================================================ -->

# Casos de Éxito

- **slug:** `/casos-de-exito/`
- **title:** Casos de Éxito · Soho · Resultados medibles en banca y retail
- **meta-description:** Más de 1.520 proyectos ejecutados. Historias con desafío, solución y resultado medible en las industrias más complejas de LATAM.

<!-- component: hero -->
**Eyebrow:** Casos de éxito
## No mostramos features. Mostramos la aguja moviéndose.
+1.520 proyectos ejecutados. Cada caso responde a la misma pregunta del C-level: ¿qué cambió en el negocio?

<!-- component: case_strip -->
**Filtro por rubro:** Todos · Banca & Fintech · Retail & Ecommerce · Servicios & Telco · Gobierno & Educación · Servicios & Salud · Finanzas, Seguros & Beneficios · IA, Arquitectura, Cloud & DevOps

Formato de cada tarjeta: Cliente (país) · Título · Bajada · Métricas · Rubro.

### Banca & Fintech
- **Creditel · Santander Consumer (Uruguay) · Originación 100% digital:** Enrolamiento biométrico con OCR integrado a bases bancarias en tiempo real. 0% fraude detectado · 85% adopción móvil año 1.
- **BBVA (Chile) · Ecosistema Backoffice Cliente 360°:** Interfaz única que centraliza datos de múltiples plataformas legadas para que los ejecutivos atiendan sin saltar entre sistemas. +95% capacidad de atención · +40% eficiencia interna.
- **Produbanco (Ecuador) · Banca móvil "Be Produbanco":** Hyper-personalización con módulos de ahorro inteligente y gestión de gastos automatizada. 25% retención segmento joven · +12 pts NPS.
- **Banco Atlántida (El Salvador) · Onboarding biométrico App ONE:** Flujo de enrolamiento frictionless que reemplaza sucursales para el segmento joven. <5 min onboarding digital · -40% CAC.
- **Banco General (Panamá) · Dashboard ejecutivo 360°:** Ficha única de cliente que integra 25 plataformas legadas en una sola pantalla. 25 plataformas integradas · -50% tiempo de atención.
- **Banisi (Panamá) · Banca corporativa & pagos internacionales:** Originación 100% online para banca corporativa, privada y de personas. 100% originación online · +500% créditos online.
- **Banco Azteca (México) · Madurez de diseño & DesignOps:** Diagnóstico y reestructuración del equipo de diseño con bases de gobernanza DesignOps. Escalabilidad y estandarización de procesos.
- **Banco Ficensa (Honduras) · SDLC acelerado con agentes IA:** Suite de agentes IA orquestados que generan componentes backend desde historias de usuario. +70% time-to-value · Backend automatizado por capas.
- **Bci Seguros (Chile) · 20 repositorios modernizados con IA:** Agentes IA que migraron y estandarizaron hasta 20 repositorios, acelerando frente a los 2 años presupuestados. 20 repositorios modernizados.
- **Coopeuch (Chile) · Auditoría de Design System:** Diagnóstico de librerías web y app validado sobre flujos transaccionales reales. 100% librerías maestras auditadas · 5 procesos validados.
- **AFP Popular (Rep. Dominicana) · Auditoría omnicanal & Design System:** Estandarización de sitio público, privado y app bajo un mismo sistema de diseño. 100% canales principales auditados.

### Retail & Ecommerce
- **Hites (Chile) · DevOps & modernización de stack:** CI/CD e infraestructura como código para soportar CyberDay sin caídas. 99,9% uptime · 2× time-to-market.
- **Parque Arauco · Falabella (Chile) · Omnicanal Pick-up:** Orquestación en tiempo real de órdenes e inventarios para Click & Collect. <3 min por retiro · +22% satisfacción neta.
- **SPIN · Cruz Verde (Chile) · Tarjeta de prepago masiva:** Embudo móvil con validación biométrica, sin módulos físicos en farmacias. +1M usuarios captados · -15% en CAC.
- **Transbank (Panamá · Chile) · Portal B2B de gestión de cobros:** Arquitectura de información que jerarquiza datos financieros para conciliación autónoma. -45% consultas a call center.
- **NIU Sushi (Chile) · App de ecommerce móvil:** Personalización de pedidos y pago de baja fricción para "hambre inmediata". +45% conversión mobile · -30% fricción de pedido.
- **Suzuki · Derco (Chile) · Preventa online Jimny:** Primer eCommerce de reserva de autos de LATAM con inventario dinámico en tiempo real. 100% sold-out en 4 horas.
- **Derco · Inchcape (Chile, Perú, Colombia, Bolivia) · Marketplace regional:** Product Squad end-to-end que unificó la operación digital en 4 países. +10.000% conversiones.
- **OXXO (México) · Sistemas internos frictionless:** Rediseño de herramientas B2E para reducir fricción operativa en tienda. Menos fricción operativa (B2E).
- **Mobil™ · Copec (Chile) · Arquitectura headless & SEO:** Frontend desacoplado del CMS con SEO técnico y analítica avanzada. Average position SEO de 13 a 6,5 · Authority score de 53 a 62.
- **BodasMax · Grupo DISTELSA (Guatemala) · Rediseño e implementación del portal de bodas:** Portal de bodas para el retail de Guatemala: rediseño e implementación completa de la plataforma.

### Servicios & Telco
- **Cable Onda · Millicom/Tigo (Panamá) · Venta digital "ONE tv":** Landings predictivas y selección de planes orientadas a conversión. +45% ventas web directas · -20% bounce rate.
- **Gasco (Chile) · Administración cloud AWS & DevOps:** Pipelines automatizados e infraestructura elástica para picos estacionales. 100% continuidad operativa · -25% costos de infraestructura.
- **Antel (Uruguay) · Ecommerce & canales digitales:** Embudo de ventas y gestión de planes postpago para lanzamientos masivos. +40% ventas online.
- **Civitatis (España) · Portal global de reservas:** Checkout simplificado y búsqueda optimizada para reservar en segundos. +25% conversión de reservas.
- **COCHA (Chile) · Asistente conversacional para atención:** Bot sobre WhatsApp con árboles de decisión que el equipo cliente actualiza sin desarrollo. Autonomía del 100% del equipo cliente.

### Gobierno & Educación
- **ChileCompra (Chile) · Mercado público accesible:** Rediseño de flujos de licitación bajo estándares de accesibilidad internacional. -30% fricción administrativa.
- **Perú Compras (Perú) · Catálogos de Acuerdos Marco:** Comparación automatizada de ofertas para más de 100 categorías de compra pública. +100 categorías a escala nacional.
- **UNAB (Chile) · Matrícula online (MOL):** Firma de contrato, simulación de arancel y pago en una sola plataforma omnicanal. 100% matrículas online.
- **PREU PDV (Chile) · Ecommerce y rediseño web mobile first:** Implementación de ecommerce y sitio auto-administrable, 100% diseño y desarrollo Soho, optimizado para SEO bajo un UI Kit propietario.
- **Alianza PDV (Chile) · Estrategia CRO & leads:** Journey del estudiante optimizado desde el primer clic hasta la matrícula. +40% leads educativos · +25% ROI marketing.
- **U. Santo Tomás (Chile) · Arquitectura de contenidos omnicanal:** Navegación unificada entre sitios públicos y privados bajo estándares globales. Omnicanalidad.
- **USS (Chile) · Upskilling & adopción Ellucian Ethos:** Aprendizaje con IA y mentoring que formó una célula técnica autónoma en 4 meses. 4 meses: célula autónoma · <30 días: talentos productivos.

### Servicios & Salud
- **Bupa (Chile) · App del asegurado:** Reembolsos con cámara y telemedicina, simplificados con research aplicado. 55% adopción canal móvil · -30% errores de captura.
- **Isapre Cruz Blanca (Chile) · Sitio transaccional privado:** Trámites críticos migrados a un entorno digital con validación en tiempo real. +45% trámites en autoatención · 24/7.
- **Zurich (Chile) · Pólizas en el Apple Watch:** Solución transaccional ligera para wearables como diferenciador de marca. +12 pts NPS digital.
- **Red Salud (Chile) · SDLC acelerado con agentes IA:** Equipo de desarrollo potenciado por IA bajo Spec Driven Development. +70% time-to-value · +50% reducción en entrega de software.

### Finanzas, Seguros & Beneficios
- **MetLife (Chile) · Portal transaccional de intermediarios:** Siniestros, endosos y estados de cuenta centralizados para corredores. +60% autoatención de corredores · -50% tiempos de gestión.
- **ASSA (Panamá · Centroamérica) · Core regional & Design System:** Design System regional que estandarizó la capa de interacción del nuevo Core en 6 países. 6 países.
- **Zurich (Chile) · Dashboard de asegurado, ahorro e inversiones:** Vista única de pólizas, fondos e inversiones con alta transparencia. 65% migración a autoatención · -40% fricción transaccional.
- **Solventa · Cruz Verde (Chile) · Onboarding digital Spin Visa:** Enrolamiento y activación de tarjeta con validación digital, sin módulos en farmacias; desarrollo pausado por dependencia de un proveedor externo. Onboarding digital sin módulos físicos.
- **Solventa (Chile) · Arquitectura DevOps & Cloud GCP:** Migración a GCP con CI/CD que redujo los despliegues de semanas a horas. 99,9% uptime.
- **Caja La Araucana (Chile) · Web de clientes modular:** Ecosistema 100% administrable con componentes reutilizables para marketing. 95 páginas publicadas · 57 componentes reutilizables.

### IA, Arquitectura, Cloud & DevOps
- **SOHO (Chile · Regional) · Suite AI Agentic SDLC:** Ecosistema de IA interno sobre +1.520 proyectos, con gobernanza DevSecOps human-in-the-loop. -70% análisis de requerimientos · -35% desarrollo de código.
- **Derco (Chile) · Refactorización de arquitectura cloud AWS:** Migración de frontends desde EC2 a contenedores serverless con CloudFront. 99,99% uptime.
- **Grupo Derco (Chile) · FinOps multi-cuenta AWS:** Auditoría de costos y Savings Plans con detección de anomalías en menos de 24 horas. US$3,2K ahorro identificado / mes.
- **SOHO (LatAm · Regional) · Orquestador de modernización con agentes IA:** 6 agentes especializados sobre Bedrock, ECS Fargate y Terraform que generan PRs atómicos. 6 agentes IA en paralelo.
- **Derco (Chile) · Bot conversacional de catálogo en tiempo real:** Flujo en Typebot conectado a un CMS Laravel con catálogo de vehículos vivo. Catálogo vivo en tiempo real.
- **BCI Seguros (Chile) · Assessment DevOps de pipelines de despliegue:** Diagnóstico y hoja de ruta DevOps para modernizar y acelerar los pipelines de despliegue. DevOps: assessment de pipelines.

<!-- component: cta -->
## ¿Tu desafío se parece a alguno de estos?
[Contáctanos](/agendar/)

---

<!-- ============================================================ -->
<!-- PÁGINA 5 · EVENTOS                                           -->
<!-- ============================================================ -->

# Eventos · Soho Talks

- **slug:** `/eventos/`
- **title:** Eventos · Soho Talks · Webinars y encuentros sobre IA aplicada
- **meta-description:** Encuentros presenciales y webinars de Soho sobre IA aplicada al negocio, diseño de producto e ingeniería de misión crítica. Próximos y pasados.

<!-- component: hero -->
**Eyebrow:** Eventos · Soho Talks
## Conversaciones que mueven la aguja.
Encuentros presenciales y webinars con el equipo que lleva 30 años resolviendo problemas de negocio con tecnología. Sin pitch de venta, con criterio.

<!-- component: events -->
**Filtros:** Próximos · Pasados | Tema: Todos · Tech · Diseño · Negocio | Formato: Todos · Presencial · Webinar | País: Todos · Chile · Ecuador · Perú · Colombia | Organizador: Todos · Soho Talks · Digital Trends

Cada evento abre un modal con: Fecha · Horario · Relator · Ubicación · Formato · [Registrarme en el evento] (enlace a Luma o a la página del organizador).

### Calendario cargado en el build (array `EVENTS`)
| Fecha | Evento | Organizador | Formato · País | Relator |
|---|---|---|---|---|
| 27/08/2026 | Agentificación de Workflows | Soho Talks | Presencial · Chile | Joaquín Trujillo |
| 09/09/2026 | Roadmap práctico para la nueva ley de protección de datos (21.719) | Soho Talks | Presencial · Chile | Javier Wilenmann y Leandro Fernández |
| 22/09/2026 | Digital Trends Summit: Finance Edition Quito | Digital Trends | Presencial · Ecuador | Soho Sponsor Oficial |
| 09/10/2026 | Seminario Ecosistemas de Pago y Ciberseguridad | Digital Trends | Presencial · Chile | Soho Sponsor Oficial |
| 21/10/2026 | IA Design Pods | Soho Talks | Presencial · Chile | Christian Reyes |
| 03/11/2026 | Digital Trends Summit: Finance Edition Santiago | Digital Trends | Presencial · Chile | Soho Sponsor Oficial |
| 06/11/2026 | Seminario Open Finance | Digital Trends | Presencial · Chile | Soho Sponsor Oficial |
| 17/11/2026 | Digital Trends Summit: Finance Edition Lima | Digital Trends | Presencial · Perú | Soho Sponsor Oficial |
| 26/11/2026 | Seminario Inteligencia Artificial para la Industria Financiera | Digital Trends | Presencial · Chile | Soho Sponsor Oficial |
| Por confirmar (nov.) | IA Design Pods | Soho Talks | Webinar · Chile | Christian Reyes |

**Pasados:** AI Quality Testing (16/06/2026, Venancio Aranguiz) · Agentic Design (19/05/2026 webinar y 22/04/2026 presencial, Christian Reyes) · Modernización de Software con IA (21/04/2026 webinar y 31/03/2026 presencial, Venancio Aranguiz) · AI-Driven Software Delivery Acceleration (28/01/2026, Venancio Aranguiz) · Seminario Inteligencia Artificial (07/08/2026, Digital Trends) · Digital Trends Summit Lima (09/06/2026), Bogotá (20/05/2026), Guayaquil (16/04/2026) y Quito (14/04/2026).

> Pendiente: al 2026-11-03 varios eventos marcados como "próximo" ya ocurrieron. Ver changelog.

<!-- component: form -->
**Eyebrow:** ¿Tienes una temática en mente?
## Propón el tema del próximo Soho Talks.
Cada charla nace de una pregunta real que le hicimos a un cliente o que un cliente nos hizo a nosotros. Si tienes una, cuéntanosla.
- Nombre *
- Teléfono (opcional)
- Correo *
- Tu sugerencia

[Enviar sugerencia]

<!-- component: cta -->
## ¿Prefieres una conversación uno a uno?
[Contáctanos](/agendar/)

---

<!-- ============================================================ -->
<!-- PÁGINA 6 · BLOG (INSIGHTS)                                   -->
<!-- ============================================================ -->

# Blog

- **slug:** `/blog/`
- **title:** Insights · Soho · IA aplicada, diseño y transformación digital
- **meta-description:** Artículos y análisis sobre IA aplicada al negocio, diseño de producto y modernización de sistemas legacy.

<!-- component: hero -->
**Eyebrow:** Blog
## Menos tendencias, más resultados.

<!-- component: cards -->
**Destacado:** De Empresa Tradicional a IA-Powered: El Manual de Transformación. La conversación sobre Inteligencia Artificial a menudo se pierde en la teoría o en los chatbots. Basado en una charla con Aaron Cassorla (CEO de Omnix), este manual va directo a la trinchera operacional: orquestar disrupciones, no solo automatizar procesos.

**Filtros por categoría:** Artículo · Diseño · TI · Innovación · UX · IA · Software Factory · Staffing · Eventos. **Orden:** Últimas entradas · Primeras entradas. Botón "Cargar más". Estado vacío: "No hay entradas que coincidan con los filtros seleccionados."

### Artículos publicados (32)
1. De Empresa Tradicional a IA-Powered: El Manual de Transformación
2. Design System: Eficiencia y Coherencia en Productos Digitales (PedidosYa)
3. Accesibilidad Digital: Una obligación legal, una oportunidad inclusiva
4. Leyes Ciberseguridad y Datos Chile 2025: Guía para Empresas
5. Paseo Cognitivo y Análisis de Flujo de Tareas: Un Dúo Poderoso para Optimizar la Experiencia del Usuario (UX)
6. Open Finance: La Guía Definitiva para la Transformación Financiera de tu Empresa
7. CX: Omnicanalidad vs. Multicanalidad. Claves para una Experiencia de Cliente exitosa
8. Transformar el Liderazgo Digital: Estrategias para Equipos de Alto Rendimiento en 2025
9. Células Ágiles Staffing: Máximo Desempeño (Retos y Soluciones)
10. El Futuro Híbrido del Retail: Tendencias, Innovación y Estrategias Clave para 2025
11. Diseño Optimista: Desbloquea el Futuro del Diseño
12. Futuro del Trabajo: Cómo la IA y el Talento Humano Reinventan los Equipos Digitales
13. Innovar en Fintech: Estrategias Clave para pivotar con éxito
14. La IA está cambiando el diseño UX. ¿Estamos listos?
15. La emergencia del AI FullStack Designer
16. Innovación Frugal: La estrategia de hacer más con menos
17. Testeos UXR en el Mundo Real: Un Enfoque Humano y Anecdótico
18. Tendencias en Productos Digitales 2024: Guía Estratégica para Empresas en la Era Digital
19. Transformación del Desarrollo: IA Generativa como aliada estratégica
20. DevOps impulsado por IA: Revolucionando el desarrollo y las operaciones
21. Eureka: del hallazgo al conocimiento
22. Comprendiendo DesignOps: Optimización para Equipos de UX
23. Cardio para Diseñadores: Integración de equipos de Diseño en entornos ágiles
24. El avance de las plataformas Low-Code y No-Code en el Desarrollo de Software
25. Tecnologías Híbridas en Mobile: Claves en la creación de Experiencias Digitales
26. Perdiendo el miedo a experimentar: Agile Product Launch
27. Siguiendo el legado de Nielsen: más allá de sus 10 principios heurísticos
28. Un enfoque transversal: Metodologías exploratorias, generativas y evaluativas en el modelo de 5 Capas de Garrett
29. Los fundamentos del Diseño Ético
30. El Diseño UX/UI en el auge de la IA
31. Soho estuvo en el Digital Bank Latam Bogotá 2023
32. Organizaciones centradas en la Experiencia de Cliente

<!-- component: cta -->
## Únete a nuestra comunidad.

---

<!-- ============================================================ -->
<!-- PÁGINA 7 · SOMOS SOHO                                        -->
<!-- ============================================================ -->

# Somos Soho

- **slug:** `/sobre/`
- **title:** Somos Soho · 30 años de rigurosidad e inteligencia continua
- **meta-description:** Tres décadas diseñando el entorno digital de LATAM. Hoy nos expandimos a Europa con el mismo método.

<!-- component: hero -->
**Eyebrow:** Somos Soho
## Del legado a la inteligencia continua.
Cumplir 30 años no es mirar atrás con nostalgia: es consolidar el derecho a liderar el futuro. Tras tres décadas liderando la transformación digital regional, aterrizamos en Europa y automatizamos el mañana con el mismo rigor de siempre.

(Imagen: equipo Soho)

<!-- component: cards -->
**Eyebrow:** Diferenciales
## Tres leyes inquebrantables.
1. **Rigurosidad:** Diseñamos para misión crítica. Donde otros ven complejidad, aplicamos método, estructura y predictibilidad. El desorden no es una opción.
2. **Business-First, AI-Driven:** La IA existe únicamente para mover la aguja financiera, optimizar la eficiencia y acelerar el time-to-market. Entendemos el código, pensamos en el negocio.
3. **Talento Aumentado:** Nuestros equipos de élite no son reemplazados por la IA: son aumentados por ella. Valor hasta un 50% más rápido sin comprometer la calidad.

<!-- component: kpis -->
- **30** años
- **15** países
- **7** delivery centers
- **150** profesionales
- **540** clientes
- **+1.520** proyectos

**En proceso de certificación 2026:** ISO/IEC 27001 (Seguridad de la información) · ISO/IEC 20000-1 (Gestión de servicios de TI) · ISO 9001 (Gestión de calidad)

<!-- component: case_strip -->
**Eyebrow:** Casos de éxito
## Resultados de negocio, no listas de features.
- **BBVA (Chile) · Backoffice Cliente 360°:** Centralizamos plataformas legadas en un panel único para los ejecutivos de atención. +95% capacidad de atención · +40% eficiencia operativa.
- **Hites (Chile) · Estabilidad en CyberDay:** Migración a IaC con pipelines CI/CD para erradicar las caídas en peaks de tráfico. 99,9% uptime en campañas · 2× time-to-market.
- **SOHO (Chile · Regional) · Suite AI Agentic SDLC:** Ecosistema de IA interno sobre +1.520 proyectos, con gobernanza DevSecOps human-in-the-loop. -70% análisis de requerimientos · -35% desarrollo de código.

[Ver todos nuestros casos de éxito](/casos-de-exito/)

<!-- component: events -->
**Eyebrow:** Próximos eventos · Soho Talks
## Conversaciones sobre IA aplicada al negocio.
[Ver todos los eventos](/eventos/)

<!-- component: cards -->
**Eyebrow:** Compliance
### Política de Prevención de Delitos
Nuestro Modelo de Prevención de Delitos conforme a la Ley N° 20.393: gobernanza, canal de denuncias y compromisos éticos.

[Ver política completa](/compliance/) · [Canal de denuncias](/canal-de-denuncias/)

<!-- component: cards -->
**Eyebrow:** Trabaja con nosotros
## Estos son algunos de nuestros beneficios.
Soho depende de cada persona que lo integra; por eso cada beneficio está pensado para marcar una diferencia real.
- **Te conectas desde donde quieras:** Trabajo remoto: cumples tus responsabilidades desde cualquier parte del mundo y te sumas a un equipo global.
- **Apostamos a tu crecimiento:** Plan de capacitaciones y certificaciones, con dos evaluaciones de desempeño al año y feedback constante.
- **Tu bienestar tiene impacto positivo:** Acceso a la app Betterfly, con beneficios para tu salud física y mental y puntos que se traducen en donaciones a causas sociales.
- **El fin de semana comienza el viernes:** Mayor flexibilidad y equilibrio entre lo personal y lo profesional: todos los viernes puedes trabajar hasta las 15 horas.

[Trabaja con nosotros](/sobre/carreras/)

<!-- component: cta -->
## El cambio es inevitable. El crecimiento es opcional.
[Contáctanos](/agendar/)

---

## Carreras

- **slug:** `/sobre/carreras/`
- **title:** Carreras · Soho · Trabaja en equipos aumentados por IA
- **meta-description:** Únete a los equipos que construyen el entorno digital de LATAM. Proyectos de misión crítica en banca, retail y telco.

<!-- component: hero -->
**Eyebrow:** Carreras
### Aumenta tu impacto con IA, no contra ella.
Únete a +150 profesionales en 7 Delivery Centers. Buscamos talento que quiera trabajar en equipos de élite aumentados por agentes de IA.

<!-- component: cards -->
**Eyebrow:** Vacantes abiertas
**Filtros:** Modalidad (Todos · Remoto · Híbrido) · Ubicación (Todos · Santiago · Providencia · Las Condes)

Listado al 2026-09-07 (se alimenta del portal de empleos):
- Banco de Talento SOHO: Postulación Espontánea (Santiago · Remoto)
- Desarrollador Full Stack Ssr (Offshore) (Providencia · Híbrido)
- Jefe de Proyectos Senior: Migración de sistemas (Santiago · Híbrido)
- Desarrollador FullStack Sr (Santiago · Híbrido)
- Analista Funcional SQL (Santiago · Híbrido)
- Agile Coach Part-Time (Las Condes · Remoto)
- QA Funcional Senior: Pruebas Mobile Android e iOS (Santiago · Remoto)
- Desarrollador Fullstack (Las Condes · Remoto)
- QA Funcional Senior: Pruebas Web (Santiago · Remoto)
- Desarrollador Drupal (Santiago · Híbrido)
- Ingeniero de Preventa Ciberseguridad (Santiago · Híbrido)
- KAM Ssr/Sr: Ciberseguridad (Las Condes · Híbrido)
- Project Manager TI: Proyectos Data e IA (Santiago · Híbrido)
- QA Tester Jr (Santiago · Híbrido)
- Project Manager TI (Santiago · Híbrido)
- Líder Técnico .NET / React (Santiago · Remoto)
- Product Designer Remoto (Colombia, Perú, Argentina)

<!-- component: cards -->
**Eyebrow:** Beneficios
Mismo bloque de beneficios que `/sobre/` (4 tarjetas).

<!-- component: faq -->
**Eyebrow:** Preguntas frecuentes
- **¿Cómo es el proceso de selección?** Postulas directamente a la vacante que más te acomode en nuestro portal de empleos. Si no encuentras una posición que calce con tu perfil, puedes dejarnos tu CV en nuestro Banco de Talento: quedas en nuestra base de datos y te contactamos apenas surja una oportunidad que coincida contigo.
- **¿Trabajan en remoto?** Sí. Tenemos posiciones remotas, híbridas y presenciales según el rol: en las remotas puedes cumplir tus responsabilidades desde cualquier parte del mundo. Contratamos talento de toda Latinoamérica y estamos abiertos a postulantes de cualquier país, coordinando siempre en horario de Chile.
- **¿Desde qué países contratan?** Operamos principalmente en toda la región de LATAM, pero también llevamos a cabo contrataciones a nivel global. Ten en cuenta que nuestra operación se rige por el huso horario de Chile. ¡Estamos abiertos a talento de cualquier parte del mundo!
- **¿Deseas conocer nuestra cultura?** ¡Por supuesto! Te invitamos a explorar nuestro [Handbook SOHO](https://spiky-chime-d6b.notion.site/Handbook-SOHO-e744127c5d0844faba0d9535e485f2a6), donde detallamos nuestros valores, propósito, estructura de equipos y mucho más. ¡Es una ventana a quiénes somos y cómo trabajamos!

---

## Compliance · Política de Prevención de Delitos

- **slug:** `/compliance/`
- **title:** Compliance · Soho · Política de Prevención de Delitos
- **meta-description:** Modelo de Prevención de Delitos de Soho conforme a la Ley N° 20.393: gobernanza, canal de denuncias y compromisos éticos.

<!-- component: hero -->
**Eyebrow:** Compliance (volver a Sobre Soho)
### Política de Prevención de Delitos.
SOHO CHILE.COM S.A.: Modelo de Prevención de Delitos (MPD) conforme a la Ley N° 20.393 sobre Responsabilidad Penal de las Personas Jurídicas.

*Elaborado por WB Consulting · Canal de denuncias · soho.lat*

<!-- component: value_prop -->
Texto legal publicado íntegro desde el documento fuente `Política de Prevención de Delitos. SOHO .docx.pdf` (carpeta local Soho.lat 2026). No se reescribe en este MD: cualquier cambio de redacción debe venir del documento legal aprobado. Estructura publicada:
1. Contexto y Objetivo
2. Alcance
3. Marco Jurídico (3.1 Responsabilidad Penal de la Persona Jurídica · 3.2 Requisitos del Modelo de Prevención)
4. Gobernanza del Modelo y Estructura de Organización (4.1 Dirección del Modelo · 4.2 De la Gerencia General · 4.3 Del Encargado de Prevención de Delitos · 4.4 Otros Responsables de Controles)
5. Ambiente de Control (5.1 Políticas y procedimientos · 5.2 Cláusulas legales · 5.3 Comunicación y difusión · 5.4 Capacitaciones · 5.5 Sanciones administrativas · 5.6 Canal de denuncias e investigaciones internas · 5.7 Mejora continua y evaluación por terceros independientes)
6. Anexos (Glosario de Delitos · Cláusulas Legales · Matriz de Riesgos · Política Anticorrupción · Reglamento Interno de Orden, Higiene y Seguridad)
7. Control de Versiones (Versión 1 · 02.2026 · Primera versión, WB Consulting)

Cierre de contacto: ¿Tienes una consulta o quieres reportar una situación relacionada con esta Política? Escribe a people(at)soho.cl o contacta directamente al Encargado de Prevención de Delitos.

<!-- component: cta -->
### ¿Dudas sobre nuestro compliance?
[Contáctanos](/agendar/)

---

## Canal de Denuncias

- **slug:** `/canal-de-denuncias/`
- **title:** Canal de Denuncias · Soho · Ley N° 20.393
- **meta-description:** Canal de denuncias de Soho conforme a la Ley N° 20.393: realiza tu denuncia de forma identificada, confidencial o anónima.

<!-- component: hero -->
**Eyebrow:** Compliance (volver a Sobre Soho)
### Canal de Denuncias.
Un espacio para consultar o denunciar posibles delitos, incumplimientos normativos o conductas irregulares, conforme a la Ley N° 20.393. Puedes hacerlo de forma identificada, confidencial o completamente anónima.

<!-- component: form -->
1. **¿Qué deseas denunciar?** * Posible delito · Incumplimiento de normativa · Incumplimiento de políticas o procedimientos internos · Conducta irregular · Otra situación
2. **¿Cómo deseas realizar la denuncia?** * Identificada · Confidencial · Anónima
   - Identificada: Nombre *, Apellido *, RUT, Cargo, Área / Empresa, Correo electrónico, Teléfono
   - Confidencial: Nombre, Correo electrónico, Teléfono. "La información proporcionada será tratada de manera confidencial de acuerdo con el procedimiento correspondiente."
   - Anónima: "No te pediremos ningún dato personal. Tu denuncia será completamente anónima."
3. **¿Qué ocurrió?** *
4. **¿Cuándo ocurrieron los hechos?** Fecha · Hora aproximada · No lo sé
5. **¿Dónde ocurrieron los hechos?** Dirección o lugar · Comuna · No lo sé
6. **¿Conoces a las personas involucradas?** * Sí · No · No lo sé (+ Agregar persona)
7. **¿Existen personas que puedan aportar información sobre los hechos?** * Sí · No · No lo sé (+ Agregar testigo)
8. **¿Tienes documentos, imágenes u otros antecedentes relacionados con la denuncia?** Adjuntar archivos (PDF, JPG, PNG, DOC o DOCX). Puedes adjuntar antecedentes que ayuden a comprender los hechos denunciados. Los archivos no son obligatorios.
9. **¿Hay algo más que quieras agregar?**
10. Declaración *: "Declaro que la información proporcionada corresponde a los antecedentes que conozco y que realizo esta denuncia de buena fe."

Enlace: Conoce la Ley N.º 20.393 ↗

[Enviar denuncia] → Modal "Revisa tu denuncia. Antes de enviarla, confirma que la información esté correcta." [Seguir editando] · [Confirmar y enviar]

---

<!-- ============================================================ -->
<!-- PÁGINA 8 · CONVERSEMOS                                       -->
<!-- ============================================================ -->

# Conversemos

- **slug:** `/agendar/`
- **title:** Conversemos · Soho · Agenda una reunión con nuestro equipo
- **meta-description:** Cuéntanos tu desafío de negocio. Equipos de élite listos para moverlo, sin ruido, con foco en el resultado.

<!-- component: hero -->
**Eyebrow:** Conversemos
## Cuéntanos tu desafío de negocio.
Te mostramos cómo aplicar IA First donde realmente importa. Sin ruido, con foco en el resultado.

<!-- component: form -->
**Datos de contacto**
- **Presencia:** Chile · USA · México · Uruguay · Panamá · Colombia · Irlanda
- **Oficina:** [Soho HQ · Av. Apoquindo 5950, piso 19, of. 118. Las Condes, Chile](https://maps.app.goo.gl/8MNnBxzC4sEx5Vt9A)
- **WhatsApp:** [+56 9 4472 2979](https://api.whatsapp.com/send/?phone=56944722979)

**Formulario**
- Nombre *
- Empresa *
- País *
- Correo corporativo *
- Teléfono celular *
- Servicio de interés (opcional; se precarga con el parámetro `?svc=` que envía cada CTA del sitio)
- ¿En qué te podemos ayudar? *

[Conversemos]

---

<!-- ============================================================ -->
<!-- CHANGELOG v1.0 → v1.1                                        -->
<!-- ============================================================ -->

# Changelog v1.0 → v1.1 (2026-11-03)

## Qué cambió respecto de v1.0
- **Arquitectura:** se eliminaron `/soluciones` y `/socios`; se renombraron `/insights` → `/blog/`, `/somos-soho` → `/sobre/`, `/agendar-reunion` → `/agendar/`, `/servicios/proyectos-experiencia` → `/servicios/proyectos-end-to-end/` y `/servicios/diseno-de-experiencia` → `/servicios/diseno-de-experiencia-soho-studio/`. Se agregaron `/ia/`, `/ia-squad/`, `/ia/agentes-sdlc/`, `/servicios/ciberseguridad/`, `/eventos/`, `/compliance/` y `/canal-de-denuncias/`.
- **Servicios:** se adopta el listado oficial de 10 líneas (confirmado el 2026-08-25). "AI, LLM & Machine Learning" pasa a IA Lab & Driven Strategy; "Arquitectura & Cloud" a Arquitectura & DevOps; "Proyectos / Experiencia" a Proyectos End-to-End; "Talent as a Service" a Staffing · Talent as a Service. Se suman Ciberseguridad (Certus by Soho) y Soho Academy (próximamente).
- **Diseño de Experiencia:** pasa a "Diseño de Experiencia: Soho Studio" con 11 productos en 3 categorías, sin precios (corrección C-001).
- **Home:** hero rotativo de 3 diapositivas, bloque de 3 verticales, bloque del design system en MD, eventos, blog y banda de partners de ciberseguridad y cloud.
- **KPIs:** v1.0 decía 7 países, 6 Delivery Centers y +540 profesionales. El sitio publica 15 países, 7 delivery centers, 150 profesionales y 540 clientes.
- **Casos de éxito:** pasan de 18 a 49, organizados en 7 rubros.
- **Industrias:** se publican 6 sectores; Logística y Transporte y Minería quedan fuera.
- **Lenguaje de CTAs:** el sitio usa "Contáctanos" en los cierres de página y "Conversemos" en CTAs intermedios y en el botón del formulario.
- **Puntuación:** este MD no usa rayas, según la guía de estilo vigente.

## Pendientes detectados en el sitio publicado (no corregidos en el HTML)
1. **Rayas en el HTML:** quedan cerca de 70 rayas en la copy publicada (17 en `/ia/agentes-sdlc/`, 12 en `/ia-squad/`, 8 en Home, 5 en Soho Studio, 4 en Ciberseguridad, 3 en Staffing y 1 en otras 8 páginas). Este MD ya trae la versión sin rayas.
2. **Países:** Home y `/sobre/` dicen "15 países", pero `/agendar/` lista 7 países de presencia. Confirmar cuál es la cifra oficial y qué significa (presencia vs. países con proyectos).
3. **Bci Seguros:** en `/ia/agentes-sdlc/` figura con 171 repositorios modernizados; en Casos, IA Lab, Consultoría y Energía figura con 20. Confirmar la cifra real y unificar.
4. **Zurich, Dashboard de ahorro:** en Casos dice "65% migración a autoatención · -40% fricción"; en Datos & Analítica dice "+65% autoatención · +15 pts NPS". Unificar.
5. **Ciberseguridad:** el título dice "Siete especialistas más" y se muestran 8 tarjetas.
6. **Home, diapositiva AI Squad:** el botón "Conversemos" precarga `?svc=Ciberseguridad`. Debería precargar AI Squad (este MD ya lo corrige).
7. **Staffing:** el quiz dice "Ocho preguntas" pero tiene 6 pasos; el título no tiene signo de apertura ("Qué talento necesita tu equipo?"); el eyebrow "Te garantizamos./" tiene una barra suelta; la primera tarjeta no abre exclamación.
8. **Eventos:** al 2026-11-03 están marcados como "próximo" eventos que ya ocurrieron (agosto a octubre y el Summit de Santiago del 3 de noviembre).
9. **Mayúsculas:** "Arquitectura & devops" aparece en minúscula en Servicios, footer y hero del servicio; el hero de voz dice "AI driven" y el resto "AI Driven". El title de la página sigue diciendo "Arquitectura & Cloud".
10. **Casos:** "Derco Chile Chile" aparece duplicado en la tarjeta de refactorización AWS; Hites usa "99.9%" en Casos y "99,9%" en el resto; Bupa usa "55%" en Casos y "+55%" en otras páginas; MetLife aparece en la página de Telecomunicaciones.
11. **Home, link de la vertical TI:** dice "Ver Software Factory & Cloud" y apunta a Software Factory; el servicio de cloud ahora se llama Arquitectura & DevOps.
12. **Versión en inglés:** existe `site-en/index.html` (Home, del 2026-08-25) sin actualizar. No se incluye en este MD.
