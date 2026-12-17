# Comité de Innovación SOHO · Votación y Priorización

Portal con las 37 propuestas (36 del Assessment IA 2027 + CMS Multivertical), votación estructurada,
ranking en vivo, exportación para Google Sheets y un copiloto agéntico.
Next.js 16 (App Router) + Tailwind CSS 4. Especificación: `especificaci_n_para_kiro_comit_de_innovaci_n_soho.md`.

## Uso local

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint && npm run build
```

## Acceso con Google (sólo cuentas de SOHO)
El portal exige iniciar sesión con Google y sólo deja pasar correos de los dominios permitidos.
El nombre con el que se vota sale de la cuenta de Google y cada persona sólo puede guardar sus propios votos.
1. En Google Cloud Console > APIs y servicios > Credenciales, crea un **ID de cliente OAuth** de tipo
   "Aplicación web". En "Orígenes autorizados de JavaScript" agrega `http://localhost:3000` y la URL
   de Vercel (y el dominio propio, si lo hay). No se necesitan URI de redirección.
2. En Vercel > Settings > Environment Variables define `GOOGLE_CLIENT_ID`, `AUTH_SECRET`
   (`openssl rand -base64 32`) y `ALLOWED_EMAIL_DOMAINS` (por ejemplo `soho.cl`). Luego redespliega.
3. Por defecto sólo entran cuentas de Google Workspace de ese dominio. Si SOHO no usa Workspace,
   define `AUTH_REQUIRE_HD=false`.
Sin esta configuración, producción rechaza todos los accesos. Con `npm run dev` y sin variables, la app
queda abierta y el nombre se escribe a mano, para poder probar en local. La sesión dura 7 días.

## Cómo se vota

- Escala 1 a 5: 1 No avanza, 2 Interesante, 3 Relevante, 4 Alta prioridad, 5 Top.
- Un voto por persona y propuesta (se puede actualizar). La prioridad se sugiere según el puntaje.
- El comité tiene 6 o más integrantes. Bajo 6 votantes el ranking se marca como preliminar.

## Votos compartidos (importante con 6+ personas)

Sin configuración, los votos se guardan en `localStorage`: cada persona ve sólo lo que votó en su navegador.
Hay dos formas de consolidar al comité:

1. **Almacén compartido (recomendado).** Crea una base Redis en Upstash (o desde Vercel > Storage > Marketplace)
   y define `UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN` (o `KV_REST_API_URL` y `KV_REST_API_TOKEN`)
   en Vercel. La app sincroniza cada 8 segundos y el encabezado muestra "Comité sincronizado".
   Define `COMITE_ADMIN_CODE` si quieres poder resetear los votos compartidos.
2. **Manual.** Cada integrante descarga su JSON en "Ranking y exportación" y quien coordina lo importa
   con "Importar JSON". La fusión conserva el voto más reciente por persona y propuesta.

Nota: con el acceso de Google configurado, el nombre del votante sale de la cuenta y no se puede cambiar.

## Exportar a Google Sheets

"Copiar para Google Sheets (TSV)" copia las 37 filas (17 columnas, Producto primero) sin saltos de línea
internos. Pega en la celda A1. El selector de decimales (coma o punto) evita que Sheets en español
interprete "4.5" como fecha. Los textos que empiezan con `=`, `+`, `-` o `@` se prefijan con `'`.

## Copiloto

Siempre funciona con el motor local (`src/lib/agent.ts`). Si defines `OPENAI_API_KEY` o `GEMINI_API_KEY`,
el chat usa ese modelo con el catálogo y los votos como contexto, y cae al motor local si falla.
Las acciones rápidas siempre usan el motor local. `/api/agent` es público: si activas una API key,
considera su costo.

## Desplegar en Vercel

```bash
npx vercel          # o importa el repositorio en vercel.com
```

No se requiere ninguna variable de entorno para votar.
