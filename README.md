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

Nota: el nombre del votante es autodeclarado y la URL no tiene login. Compártela sólo con el comité.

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
