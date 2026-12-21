# AI Design

Curso práctico de diseño de producto (UI/UX) para personas sin formación en diseño. El objetivo es desarrollar **criterio**, no ejecución profesional: saber qué pedirle a una IA, qué componentes encajan en cada caso y cómo estructurar un flujo.

Todo el curso se lee desde una web estática, sin servidor ni instalación.

## Leerlo

- **Online:** https://juanexpensive.github.io/ai-design/
- **En local:** abre `index.html` con doble clic. Funciona sin internet.
- **Sin navegador:** el contenido está en [`content/`](content/) en Markdown.

## Estructura

```
ai-design/
├── index.html              # la web (lector del curso)
├── content/                # el curso, en Markdown (fuente de verdad)
│   ├── 00-plan.md
│   ├── 01-como-piensa-un-disenador.md
│   ├── glosario.md
│   ├── plantilla-prompt.md
│   └── recursos.md
├── assets/
│   ├── style.css
│   ├── app.js
│   ├── content.js          # generado: no editar a mano
│   └── vendor/             # marked.js e Inter, incluidos para funcionar offline
└── scripts/build.mjs       # convierte content/*.md en assets/content.js
```

## Añadir o editar contenido

1. Edita o crea el `.md` en `content/`. Los módulos se llaman `NN-nombre.md` (por ejemplo `02-flujos-y-arquitectura.md`); el resto, `glosario.md`, `plantilla-prompt.md` y `recursos.md`.
2. Regenera la web (requiere Node 18+):

   ```bash
   node scripts/build.mjs
   ```
3. Haz commit y push. GitHub Pages publica solo.

Los títulos y descripciones de los 14 módulos viven en `scripts/build.mjs`. Un módulo sin archivo aparece como "Próximamente".

## Notas

- El progreso ("módulo completado") y el tema claro/oscuro se guardan en el navegador de quien lee, no en el repo.
- Las entregas de ejercicios no están en este repositorio, porque es público.
