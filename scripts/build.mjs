// Genera assets/content.js a partir de los .md de content/.
// Uso: node scripts/build.mjs
//
// Por qué existe: así index.html funciona abriéndolo con doble clic (file://),
// donde el navegador no permite cargar los .md con fetch().

import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const contentDir = join(root, 'content');

const GROUPS = [
  { id: 'A', name: 'Pensar como diseñador', sub: 'UX' },
  { id: 'B', name: 'Vestir la interfaz', sub: 'UI' },
  { id: 'C', name: 'Aplicar y consolidar', sub: 'Práctica' },
  { id: 'D', name: 'Trabajar con IA y cerrar', sub: 'IA' },
];

const MODULES = [
  [1, 'A', 'Cómo piensa un diseñador', 'Define problema, usuario, objetivo y flujo antes de dibujar nada.'],
  [2, 'A', 'Flujos y arquitectura de información', 'Mapea pantallas y caminos, organiza contenido y elige navegación.'],
  [3, 'A', 'Usabilidad: heurísticas de Nielsen', 'Analiza una app con método y explica por qué falla o funciona.'],
  [4, 'A', 'Wireframes', 'Dibuja pantallas en baja fidelidad, en papel o con herramientas simples.'],
  [5, 'B', 'Jerarquía, espaciado y rejilla', 'Decide qué debe destacar y ordena una pantalla.'],
  [6, 'B', 'Tipografía, color y contraste', 'Elige y combina texto y color con criterio.'],
  [7, 'B', 'Componentes', 'Elige el componente adecuado en cada caso.'],
  [8, 'B', 'Estados de interfaz', 'Diseña vacío, carga, error, éxito y deshabilitado.'],
  [9, 'C', 'Patrones típicos', 'Onboarding, registro, búsqueda, ajustes, checkout y dashboards.'],
  [10, 'C', 'Accesibilidad y móvil', 'Diseña para todo tipo de usuarios y pantallas.'],
  [11, 'C', 'Sistemas de diseño', 'Define un estilo coherente: paleta, tipografía, radios y sombras.'],
  [12, 'C', 'Referencias y moodboards', 'Reúne referencias y conviértelas en reglas de estilo.'],
  [13, 'D', 'Comunicarte con la IA', 'Traduce frases vagas a peticiones concretas con una plantilla.'],
  [14, 'D', 'Proyecto final', 'Diseña una app ficticia de principio a fin.'],
];

const EXTRAS = [
  ['glosario', 'Glosario', 'Todos los términos del curso, en un solo sitio.'],
  ['plantilla-prompt', 'Plantilla de prompt', 'Un prompt reutilizable para pedir diseño a una IA.'],
  ['recursos', 'Recursos externos', 'Dónde seguir aprendiendo. Gratuitos primero.'],
];

const files = readdirSync(contentDir).filter((f) => f.endsWith('.md'));
const read = (name) => (name ? readFileSync(join(contentDir, name), 'utf8').replace(/\r\n/g, '\n') : null);
const find = (re) => files.find((f) => re.test(f));

const pad = (n) => String(n).padStart(2, '0');

const modules = MODULES.map(([n, group, title, blurb]) => ({
  id: pad(n),
  n,
  group,
  title,
  blurb,
  md: read(find(new RegExp(`^${pad(n)}-`))),
}));

const extras = EXTRAS.map(([id, title, blurb]) => ({
  id,
  title,
  blurb,
  md: read(find(new RegExp(`^${id}\\.md$`))),
}));

const plan = {
  id: 'plan',
  title: 'Plan del curso',
  blurb: 'Objetivos, índice, ritmo y cómo funciona cada módulo.',
  md: read(find(/^00-/)),
};

// Aviso si hay .md que no encajan en ningún sitio
const used = new Set();
for (const p of [plan, ...modules, ...extras]) {
  if (!p.md) continue;
  const f = p.id === 'plan' ? find(/^00-/) : /^\d\d$/.test(p.id) ? find(new RegExp(`^${p.id}-`)) : `${p.id}.md`;
  used.add(f);
}
for (const f of files) if (!used.has(f)) console.warn(`⚠ ${f} no se usa: revisa el nombre o MODULES/EXTRAS en scripts/build.mjs`);

const data = { groups: GROUPS, plan, modules, extras };
writeFileSync(join(root, 'assets', 'content.js'), `window.COURSE = ${JSON.stringify(data)};\n`);

const avail = modules.filter((m) => m.md).length;
console.log(`✓ assets/content.js generado · ${avail}/${modules.length} módulos disponibles`);
