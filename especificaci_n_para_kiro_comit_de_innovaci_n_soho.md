# Especificación Técnica y Funcional para Kiro — Portal Agéntico del Comité de Innovación SOHO

## 1. Objetivo y Contexto
Construir en tiempo récord (para usar **hoy**) una aplicación web interactiva y agéntica llamada **Comité de Innovación SOHO — Votación y Priorización**, lista para desplegarse en **Vercel**.

El portal permite que los integrantes del Comité de Innovación de SOHO:
1. Lean de forma clara, ordenada y sin columnas descuadradas las **37 propuestas** (las 36 ideas del Comité de Innovación / Assessment IA 2027 más la propuesta incorporada fuera de tiempo: **CMS Multivertical**).
2. Filten y comparen propuestas según dos verticales estratégicas:
   - **Producto / Monetización** (prioritaria: soluciones comercializables, empaquetables o con generación directa de ingresos/servicios para clientes).
   - **Aceleración Interna (Herramientas)** (plataformas, agentes, automatizaciones, estándares y gobernanza para acelerar equipos y reducir riesgos dentro de SOHO).
3. Emitan su **voto estructurado** con justificación breve y vean un **ranking y consenso en tiempo real**.
4. Interactúen con un **Copiloto Agéntico** contextualizado con todas las propuestas, autores, verticales y el detalle del CMS Multivertical, además de exportar/copiar el resumen para la **Matriz de Selección (Google Sheets)** y preparar la **sesión con los autores**.

---

## 2. Stack Recomendado para Salida Rápida y Deploy en Vercel
- **Framework:** Next.js (App Router, TypeScript) o Vite + React + Tailwind CSS (preferiblemente **Next.js App Router** para deploy directo en Vercel con cero fricción).
- **Estilos:** Tailwind CSS con estética limpia, corporativa-moderna, alto contraste y diseño responsive.
- **Persistencia (MVP para hoy):**
  - Estado inicial embebido con las **37 propuestas** precargadas.
  - Persistencia inmediata en `localStorage` para que funcione sin depender de configuraciones externas al minuto 1.
  - Capa opcional/preparada para sincronizar o exportar votos a **JSON / CSV / Google Sheets** (o API route `/api/votes` si se conecta una base o webhook).
- **Agente / Asistente IA:**
  - Implementar una interfaz de chat agéntico integrada (`/api/agent` si hay API key configurada en Vercel, con **motor heurístico/agéntico local de respaldo** que funcione **siempre** incluso sin variables de entorno configuradas, respondiendo consultas sobre verticales, autores, comparativas, agrupaciones, brechas de votación y recomendaciones para el comité).

---

## 3. Reglas de Datos y Estructura de las 37 Propuestas

Cada propuesta debe tener exactamente estos campos tipados:

```ts
export type Vertical = "Producto / Monetización" | "Aceleración Interna (Herramientas)";
export type EstadoSeleccion = "Preseleccionada" | "Sin seleccionar";
export type PotencialImpacto = "Muy alto" | "Alto" | "Medio-Alto" | "Medio";

export interface Propuesta {
  id: string; // "01" a "37"
  vertical: Vertical;
  tema: string;
  titulo: string;
  descripcion: string;
  autor: string;
  potencial: PotencialImpacto;
  enfoque: string;
  estadoInicial: EstadoSeleccion;
  notas?: string;
}

export interface VotoRegistro {
  id: string;
  propuestaId: string;
  votante: string;
  puntaje: number; // Escala 1 a 5 (o 0 a 3: 0=No avanza, 1=Interesante, 2=Alta prioridad, 3=Top / Impulsor)
  prioridad: "Alta" | "Media" | "Baja";
  comentario: string;
  timestamp: string;
}
```

### Datos Precargados Obligatorios (37 Propuestas)

1. **ID 01** | `Producto / Monetización` | `Mensaje (fuera de tiempo)` | `CMS Multivertical` | Plataforma multitenant diseñada para gestionar catálogos de productos de alto valor. Cada rubro cuenta con campos y configuraciones propias, operando sobre un único codebase con aislamiento de base de datos por cliente. Stack: Payload CMS dentro de Next.js 16, React 19 y PostgreSQL. | `Mensaje (fuera de tiempo)` | `Muy alto` | Producto SaaS / licenciamiento o implementación multicliente por vertical | `Preseleccionada` | Llegó fuera de tiempo; validar modelo comercial, clientes objetivo y empaquetamiento.
2. **ID 02** | `Producto / Monetización` | `Servicios para ofrecer a clientes` | `Portal de seguimiento, métricas y calidad (tipo Red Salud)` | Portal de seguimiento, métricas y calidad (como el de Red Salud), partiendo con un assessment de un mes. | `Federico Guggeri` | `Alto` | Assessment inicial pagado + servicio continuo de observabilidad y calidad | `Preseleccionada`
3. **ID 03** | `Producto / Monetización` | `Servicios para ofrecer a clientes` | `Pentesting asistido por IA como servicio` | Pentesting asistido por IA, como servicio y antes de cada salida a producción. | `Ezequiel Loaiza` | `Alto` | Servicio recurrente por release o contrato de seguridad continua | `Preseleccionada`
4. **ID 04** | `Producto / Monetización` | `Servicios para ofrecer a clientes` | `Sistemas de diseño estándar con IA adaptables al cliente` | Sistemas de diseño estándar creados con IA, adaptables al cliente. | `Alexander González` | `Medio-Alto` | Acelerador de proyectos y paquete vendible de design system adaptable | `Preseleccionada`
5. **ID 05** | `Producto / Monetización` | `Servicios para ofrecer a clientes` | `App de seguimiento centralizado de pacientes y médicos en enfermedades crónicas` | App de seguimiento centralizado de pacientes y médicos en enfermedades crónicas. | `Andrea Vásquez` | `Alto` | Producto vertical especializado para clínicas, prestadores o programas de salud | `Preseleccionada`
6. **ID 06** | `Aceleración Interna (Herramientas)` | `Pruebas y calidad (QA)` | `RedPulse: plataforma de calidad con IA` | RedPulse: plataforma de calidad con IA para analizar historias y generar y auditar casos de prueba. | `Giancarlo Palomino (quiere liderarla)` | `Alto` | Acelera diseño, generación y auditoría de QA; potencial de evolución a servicio/producto | `Preseleccionada`
7. **ID 07** | `Aceleración Interna (Herramientas)` | `Pruebas y calidad (QA)` | `Digitalización de pruebas con IA para detectar errores` | Digitalización de pruebas con IA para detectar errores (por ejemplo, Simce). | `Mauricio Escobar` | `Medio` | Automatización de revisión y detección de errores en pruebas | `Sin seleccionar`
8. **ID 08** | `Aceleración Interna (Herramientas)` | `Pruebas y calidad (QA)` | `Estandarizar flujos de pruebas repetitivas con IA` | Estandarizar flujos de pruebas repetitivas con formatos que la IA completa. | `Álvaro Ibáñez` | `Medio` | Estandarización de flujos repetitivos de QA | `Sin seleccionar`
9. **ID 09** | `Aceleración Interna (Herramientas)` | `Pruebas y calidad (QA)` | `Simulador de usuarios pre-producción` | Simulador de usuarios para anticipar fallas antes de salir a producción. | `Davian Ascanio` | `Medio` | Detección temprana de fallas antes de salir a producción | `Sin seleccionar`
10. **ID 10** | `Aceleración Interna (Herramientas)` | `Pruebas y calidad (QA)` | `Mirada de QA para iniciativas de IA de SOHO` | Mirada de QA para entrenar y validar las iniciativas de IA de SOHO. | `Mayret Barrios (quiere participar)` | `Medio` | Validación y aseguramiento de calidad en iniciativas internas de IA | `Sin seleccionar`
11. **ID 11** | `Aceleración Interna (Herramientas)` | `Conocimiento de SOHO y de los clientes` | `Chat interno con base documental de SOHO` | Chat interno con toda la base documental de SOHO (vacaciones, pagos, seguros, beneficios). | `Claudio Silva` | `Medio-Alto` | Autoservicio rápido en consultas internas de RR. HH. y operación | `Preseleccionada`
12. **ID 12** | `Aceleración Interna (Herramientas)` | `Conocimiento de SOHO y de los clientes` | `Búsqueda documental con agente por área` | Infraestructura de búsqueda sobre documentos para toda la compañía, con un agente por área. | `Tomás Oyaneder` | `Alto` | Búsqueda transversal y agentes especializados por área | `Preseleccionada`
13. **ID 13** | `Aceleración Interna (Herramientas)` | `Conocimiento de SOHO y de los clientes` | `Glosario de negocio y dashboards de cliente` | Glosario de negocio compartido y dashboards para entender al cliente. | `Matías Bravo` | `Medio` | Alineación de contexto de negocio y comprensión de cuentas | `Sin seleccionar`
14. **ID 14** | `Aceleración Interna (Herramientas)` | `Biblioteca de skills, prompts y frameworks` | `Repositorio interno de prompts probados y plantillas` | Repositorio interno de prompts probados y plantillas de contexto para tareas de desarrollo. | `Daniel Retamales (se suma a un piloto)` | `Alto` | Reutilización de prompts y plantillas probadas en desarrollo | `Preseleccionada`
15. **ID 15** | `Aceleración Interna (Herramientas)` | `Biblioteca de skills, prompts y frameworks` | `Lista de skills confiables probadas por pares` | Lista de skills confiables, probadas por otras personas. | `Fabrizio Tonin` | `Alto` | Confianza y reutilización de skills validadas por el equipo | `Preseleccionada`
16. **ID 16** | `Aceleración Interna (Herramientas)` | `Biblioteca de skills, prompts y frameworks` | `Skills para el flujo de desarrollo estándar` | Skills para el flujo de desarrollo estándar de la compañía. | `Sebastián Mainero` | `Alto` | Aceleración del ciclo estándar de desarrollo en SOHO | `Preseleccionada`
17. **ID 17** | `Aceleración Interna (Herramientas)` | `Biblioteca de skills, prompts y frameworks` | `Skills generales de organización paso a paso` | Skills generales de organización, con guía paso a paso. | `Kall Lasnibat` | `Medio` | Guías paso a paso para tareas organizacionales | `Sin seleccionar`
18. **ID 18** | `Aceleración Interna (Herramientas)` | `Biblioteca de skills, prompts y frameworks` | `Skills para documentos formales y planes de pruebas` | Skills para documentos formales y planes de pruebas según normas del cliente. | `Hander Gutiérrez` | `Medio` | Generación más rápida de documentación y planes normativos | `Sin seleccionar`
19. **ID 19** | `Aceleración Interna (Herramientas)` | `Biblioteca de skills, prompts y frameworks` | `Frameworks base por stack del cliente con IA` | Frameworks base según el stack del cliente, generados con IA. | `Cristian Villacura` | `Alto` | Arranque más rápido de proyectos según el stack del cliente | `Preseleccionada`
20. **ID 20** | `Aceleración Interna (Herramientas)` | `Biblioteca de skills, prompts y frameworks` | `Kit de incorporación a módulos desconocidos` | Kit de incorporación a módulos desconocidos (mapa de módulo, dependencias, tests, convenciones). | `Cristián Álvarez` | `Alto` | Reduce curva de aprendizaje al entrar a módulos existentes | `Preseleccionada`
21. **ID 21** | `Aceleración Interna (Herramientas)` | `Revisión de código y de entregables` | `Agente de revisión de código antes del PR` | Agente que revisa el código antes del PR, con la arquitectura y reglas del proyecto. | `Jorge Mejía` | `Alto` | Detecta desvíos de arquitectura y reglas antes de abrir PR | `Preseleccionada`
22. **ID 22** | `Aceleración Interna (Herramientas)` | `Revisión de código y de entregables` | `Copiloto de incorporación y revisión pre-PR` | Copiloto de incorporación que también revisa cada cambio antes del PR. | `Camilo Mansfeld (quiere participar)` | `Alto` | Apoya incorporación y revisión continua previa al PR | `Preseleccionada`
23. **ID 23** | `Aceleración Interna (Herramientas)` | `Revisión de código y de entregables` | `Skills y agentes para código e historias de usuario` | Skills y agentes que revisan código y arman bien las historias de usuario. | `Jorge Molina` | `Medio-Alto` | Mejora calidad de código y redacción/estructura de HU | `Preseleccionada`
24. **ID 24** | `Aceleración Interna (Herramientas)` | `Revisión de código y de entregables` | `IA para documentación y PR de cada release` | IA para crear la documentación y el PR de cada release. | `Miguel Castrillón` | `Medio` | Acelera cierre de releases y documentación asociada | `Sin seleccionar`
25. **ID 25** | `Aceleración Interna (Herramientas)` | `Automatizar tareas de gestión y documentos` | `Historias de usuario con IA a Monday (con validación)` | Crear historias de usuario con IA y cargarlas a Monday; la persona valida. | `Ignacio Valdebenito` | `Medio-Alto` | Acelera creación y carga de HU en Monday con validación humana | `Preseleccionada`
26. **ID 26** | `Aceleración Interna (Herramientas)` | `Automatizar tareas de gestión y documentos` | `Agente para reportería, capacitaciones y presentaciones` | Agente para reportería, capacitaciones y presentaciones del modelo en clientes. | `Ignacio Soto` | `Medio-Alto` | Acelera reportes, capacitaciones y presentaciones a clientes | `Preseleccionada`
27. **ID 27** | `Aceleración Interna (Herramientas)` | `Automatizar tareas de gestión y documentos` | `Presentaciones automáticas con look & feel de SOHO` | Presentaciones automáticas con el look and feel exacto de la organización. | `Hescar Zambrano` | `Medio-Alto` | Ahorra tiempo manteniendo la identidad visual de SOHO | `Preseleccionada`
28. **ID 28** | `Aceleración Interna (Herramientas)` | `Automatizar tareas de gestión y documentos` | `Seguimiento de fichas de producto en Confluence` | Seguimiento de fichas de producto en Confluence (campos faltantes y homologación). | `Pamela De la Fuente` | `Medio` | Control de completitud y consistencia de fichas en Confluence | `Sin seleccionar`
29. **ID 29** | `Aceleración Interna (Herramientas)` | `Automatizar tareas de gestión y documentos` | `Automatizar seguimientos y bi-weeklys con Google Script` | Automatizar seguimientos y bi-weeklys con un script de Google. | `Valeria Dabramo` | `Medio` | Automatización de seguimientos y ceremonias bi-weekly | `Sin seleccionar`
30. **ID 30** | `Aceleración Interna (Herramientas)` | `Automatizar tareas de gestión y documentos` | `Ordenar información repetitiva y resúmenes en SOHO` | Ordenar información repetitiva y hacer resúmenes básicos dentro de SOHO. | `Patricia Pimienta (quiere probarlo)` | `Medio` | Simplifica tareas repetitivas de orden y síntesis | `Sin seleccionar`
31. **ID 31** | `Aceleración Interna (Herramientas)` | `Adopción, seguridad y cultura de IA` | `Herramientas autorizadas para evitar fuga de datos sensibles` | Que SOHO entregue herramientas autorizadas, para evitar filtrar información sensible. | `Jorge Colmenárez` | `Alto` | Gobernanza y prevención de fuga de información sensible | `Preseleccionada`
32. **ID 32** | `Aceleración Interna (Herramientas)` | `Adopción, seguridad y cultura de IA` | `Limpieza de datos confidenciales antes de usar agentes` | Herramienta para limpiar datos confidenciales de documentos antes de usar agentes. | `Sebastián Mainero` | `Alto` | Sanitización previa de datos sensibles antes de invocar agentes | `Preseleccionada`
33. **ID 33** | `Aceleración Interna (Herramientas)` | `Adopción, seguridad y cultura de IA` | `Estrategia de IA por cuenta y comunidades de práctica` | Estrategia de uso de IA por cuenta y comunidades de práctica. | `Antonio Gallardo` | `Medio` | Adopción estructurada por cuenta y aprendizaje entre pares | `Sin seleccionar`
34. **ID 34** | `Aceleración Interna (Herramientas)` | `Adopción, seguridad y cultura de IA` | `Agente por desarrollador para pair programming` | Un agente por desarrollador para pair programming, más práctico y menos técnico. | `Carlos Tognarelli` | `Medio` | Asistencia cotidiana de pair programming | `Sin seleccionar`
35. **ID 35** | `Aceleración Interna (Herramientas)` | `Reclutamiento y selección` | `Kit de reclutamiento con IA por requerimiento de cliente` | Kit de reclutamiento con IA: brief desde el requerimiento del cliente, preguntas de entrevista, pauta de evaluación y valor de cada candidato. | `Javier Rivera (quiere participar)` | `Medio-Alto` | Estandariza y acelera procesos de selección por requerimiento | `Preseleccionada`
36. **ID 36** | `Aceleración Interna (Herramientas)` | `Reclutamiento y selección` | `Presentación de candidatos con dashboard por cliente` | Presentación de candidatos enfocada en lo que valora cada cliente, con un dashboard por cliente. | `Valeria Dabramo` | `Medio-Alto` | Mejora presentación de candidatos y visibilidad por cliente | `Preseleccionada`
37. **ID 37** | `Aceleración Interna (Herramientas)` | `Reclutamiento y selección` | `Agente de IA para evaluar CV con criterios generales` | Agente de IA que evalúa CV con criterios generales. | `Valeria Dabramo` | `Medio` | Filtro inicial de CVs según criterios generales | `Sin seleccionar`

---

## 4. Experiencia de Usuario y Pantallas Clave

### A. Barra Superior y Selector de Votante
- Selector rápido del nombre del integrante del comité (o ingreso rápido de nombre) para asociar sus votos.
- KPIs en tiempo real:
  - Total de propuestas (`37`)
  - Preseleccionadas (`23` — con badge destacando `CMS Multivertical` como entrada tardía en `Producto / Monetización`)
  - Votos emitidos por el usuario / total del comité
  - Top actual en **Producto / Monetización** y **Aceleración Interna**

### B. Explorador y Votación de Propuestas
- Tabs o filtros rápidos:
  - **Todas (37)**
  - **Preseleccionadas (23)** *(activo por defecto para facilitar la votación rápida)*
  - **Producto / Monetización** *(prioritaria)*
  - **Aceleración Interna (Herramientas)**
  - **Solo Sin Seleccionar (14)**
- Buscador por palabra clave, tema o autor.
- En cada tarjeta o fila de propuesta:
  - ID, Vertical, Tema, Autor (resaltando quién quiere liderar/participar/probar), Potencial de Impacto y Enfoque.
  - Control de voto inmediato: puntaje (`1` a `5` o selección rápida *No avanza / Interesante / Alta prioridad / Top*) + campo breve de comentario + botón **Guardar voto**.
  - Visualización de votos acumulados y promedio.

### C. Panel del Copiloto Agéntico (Asistente de Decisión)
Panel lateral o drawer persistente con:
- **Botones de acción agéntica con un clic:**
  1. *"Recomendar Top 3 de Producto y Top 5 de Herramientas"*
  2. *"Detectar superposiciones o ideas que se pueden fusionar"* (ej. revisión pre-PR IDs 21-23; skills/prompts IDs 14-16; seguridad de datos IDs 31-32)
  3. *"Analizar el CMS Multivertical frente a otras ideas de producto"*
  4. *"Preparar guion para sesión con autores de las más votadas"*
- **Chat interactivo:** Responde preguntas sobre cualquiera de las 37 propuestas o el estado actual de la votación.

### D. Ranking en Vivo y Exportación para Google Sheets
- Vista de **Ranking / Resultados** separada por **Producto / Monetización** y **Aceleración Interna**.
- Botones para:
  - **Copiar TSV / CSV listo para pegar en Google Sheets** (separado por tabulaciones `\t` para que al pegar en `A1` de Google Sheets **nunca** se descuadren las columnas).
  - **Exportar JSON / CSV** de votos y ranking.
  - **Resetear votos de prueba** (con confirmación).

---

## 5. Instrucciones Paso a Paso para Kiro (Construcción y Deploy en Vercel)

1. **Inicializar proyecto:**
   Crea una aplicación Next.js con App Router y Tailwind CSS (`npx create-next-app@latest soho-innovacion-comite --typescript --tailwind --eslint`).
2. **Crear estructura modular:**
   - `src/data/propuestas.ts` con las 37 propuestas exactas.
   - `src/lib/agent.ts` con la lógica agéntica (análisis de verticales, sinergias/duplicidades, recomendaciones y respuestas contextuales).
   - `src/lib/exportSheets.ts` para generar formato TSV limpio (sin saltos de línea internos que rompan celdas en Google Sheets) y CSV.
   - `src/components/VoteCard.tsx`, `src/components/AgentPanel.tsx`, `src/components/RankingView.tsx`.
3. **Configurar `/api/agent` (opcional):**
   Si existe `OPENAI_API_KEY` o `GEMINI_API_KEY` en el entorno, usarla con un prompt del sistema que incluya el catálogo de las 37 propuestas y los votos actuales; si no está configurada, delegar limpiamente a `src/lib/agent.ts` para que la app funcione al 100% desde el primer segundo.
4. **Verificar build local:**
   Ejecutar `npm run lint` y `npm run build` asegurando cero errores de TypeScript o ESLint.
5. **Desplegar en Vercel:**
   Subir a repositorio Git y desplegar en Vercel (`vercel` o importando el repo en Vercel Dashboard). Asegurar que no sea obligatorio configurar variables de entorno para que el comité pueda votar hoy mismo.

---

## 6. Criterios de Aceptación ("Listo para usar hoy")
- [ ] Las 37 propuestas están cargadas y correctamente clasificadas entre `Producto / Monetización` y `Aceleración Interna (Herramientas)`.
- [ ] El `CMS Multivertical` (ID 01) aparece visible con su stack (`Payload CMS en Next.js 16`, `React 19`, `PostgreSQL`), arquitectura multitenant y aislamiento de BD por cliente.
- [ ] Un integrante del comité puede elegir su nombre, votar propuestas, dejar comentario y ver el ranking actualizarse al instante.
- [ ] El copiloto agéntico responde preguntas y ejecuta acciones rápidas sobre las propuestas y la votación.
- [ ] El botón *"Copiar para Google Sheets (TSV)"* genera texto limpio que pega en columnas exactas sin desalineaciones.
- [ ] `npm run build` pasa sin errores para desplegar en Vercel.