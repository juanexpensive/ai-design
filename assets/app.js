// AI Design · lector del curso. Sin dependencias salvo marked (vendor/).
(() => {
  'use strict';

  const C = window.COURSE;
  const app = document.getElementById('app');
  const menu = document.getElementById('menu');
  const menuBtn = document.getElementById('menu-btn');
  const themeBtn = document.getElementById('theme-btn');
  const root = document.documentElement;

  if (!C || !window.marked) {
    app.innerHTML = '<div class="notice"><h1>No se pudo cargar el curso</h1><p>Falta assets/content.js o assets/vendor/marked.min.js.</p></div>';
    return;
  }

  /* ---------- Utilidades ---------- */

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* sin almacenamiento */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* sin almacenamiento */ } },
  };

  const isDone = (id) => store.get('aidesign:done:' + id) === '1';
  const setDone = (id, v) => (v ? store.set('aidesign:done:' + id, '1') : store.del('aidesign:done:' + id));

  /* ---------- Datos ---------- */

  const plan = { ...C.plan, kind: 'extra' };
  const modules = C.modules.map((m) => ({ ...m, kind: 'module' }));
  const extras = C.extras.map((e) => ({ ...e, kind: 'extra' }));
  const pages = [plan, ...modules, ...extras];
  const readable = pages.filter((p) => p.md);
  const groupOf = (id) => C.groups.find((g) => g.id === id);

  /* ---------- Tema ---------- */

  const effectiveTheme = () => root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  themeBtn.addEventListener('click', () => {
    const next = effectiveTheme() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    store.set('aidesign:theme', next);
  });

  /* ---------- Menú ---------- */

  function menuItem(p, current) {
    const num = p.kind === 'module' ? `<span class="menu-num">${p.n}</span>` : '<span class="menu-num"></span>';
    const tick = isDone(p.id) ? '<span class="tick" aria-label="Completado">✓</span>' : '';
    if (!p.md) return `<span class="menu-item is-soon">${num}${esc(p.title)}</span>`;
    return `<a class="menu-item${p.id === current ? ' is-current' : ''}" href="#/${p.id}">${num}${esc(p.title)}${tick}</a>`;
  }

  function buildMenu(current) {
    const group = (label, items) => `<div class="menu-group"><p class="menu-label">${esc(label)}</p>${items.map((p) => menuItem(p, current)).join('')}</div>`;
    const blocks = C.groups.map((g) => group(`Bloque ${g.id} · ${g.name}`, modules.filter((m) => m.group === g.id)));
    menu.innerHTML = `<div class="menu-inner">${group('Curso', [plan])}${blocks.join('')}${group('Material', extras)}</div>`;
  }

  function setMenu(open) {
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
  }
  menuBtn.addEventListener('click', () => setMenu(menu.hidden));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); } });

  /* ---------- Portada ---------- */

  function card(p) {
    const eyebrow = p.kind === 'module' ? `Módulo ${p.n}` : 'Material';
    let status = 'Leer';
    let cls = '';
    if (!p.md) { status = 'Próximamente'; cls = ' is-soon'; }
    else if (isDone(p.id)) { status = 'Completado ✓'; cls = ' is-done'; }
    else if (p.kind === 'module') status = 'Disponible';
    const inner = `<span class="card-eyebrow">${eyebrow}</span><span class="card-title">${esc(p.title)}</span><span class="card-blurb">${esc(p.blurb)}</span><span class="chip${cls}">${status}</span>`;
    return p.md ? `<a class="card" href="#/${p.id}">${inner}</a>` : `<div class="card is-soon" aria-disabled="true">${inner}</div>`;
  }

  function renderHome() {
    const doneCount = modules.filter((m) => m.md && isDone(m.id)).length;
    const next = modules.find((m) => m.md && !isDone(m.id));
    const anyDone = doneCount > 0;
    const cta = next
      ? `<a class="btn" href="#/${next.id}">${anyDone ? 'Continuar' : 'Empezar'}: módulo ${next.n}</a>`
      : '';
    const pct = Math.round((doneCount / modules.length) * 100);

    const blocks = C.groups.map((g) => `
      <section class="block">
        <div class="block-head"><h2>${esc(g.name)}</h2><p>Bloque ${g.id} · ${esc(g.sub)}</p></div>
        <div class="grid">${modules.filter((m) => m.group === g.id).map(card).join('')}</div>
      </section>`).join('');

    app.innerHTML = `
      <div class="wrap">
        <section class="hero">
          <p class="eyebrow">Curso práctico · UI y UX desde cero</p>
          <h1>Diseña apps con criterio.</h1>
          <p class="lead">Teoría breve, muchos ejercicios y un objetivo: saber qué pedirle a una IA. Sin programar.</p>
          <div class="hero-cta">${cta}<a class="btn btn-ghost" href="#/plan">Ver el plan</a></div>
          <div class="meter-wrap">
            <div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="${modules.length}" aria-valuenow="${doneCount}"><span style="width:${pct}%"></span></div>
            <p class="meter-label">${doneCount} de ${modules.length} módulos completados</p>
          </div>
        </section>
        ${blocks}
        <section class="block">
          <div class="block-head"><h2>Material</h2><p>Se completa a lo largo del curso</p></div>
          <div class="grid">${[plan, ...extras].map(card).join('')}</div>
        </section>
      </div>`;
  }

  /* ---------- Página de contenido ---------- */

  function decorate(doc, p) {
    // ids en encabezados
    const seen = new Set();
    doc.querySelectorAll('h2, h3').forEach((h) => {
      let id = slug(h.textContent) || 'seccion';
      while (seen.has(id)) id += '-2';
      seen.add(id);
      h.id = id;
    });

    // tablas con scroll horizontal
    doc.querySelectorAll('table').forEach((t) => {
      const w = document.createElement('div');
      w.className = 'table-wrap';
      t.parentNode.insertBefore(w, t);
      w.appendChild(t);
    });

    // enlaces externos
    doc.querySelectorAll('a[href^="http"]').forEach((a) => { a.target = '_blank'; a.rel = 'noopener noreferrer'; });

    // cabecera sobre el título + índice interno (solo módulos)
    const h1 = doc.querySelector('h1');
    if (h1 && p.kind === 'module') {
      const g = groupOf(p.group);
      const eyebrow = document.createElement('p');
      eyebrow.className = 'eyebrow';
      eyebrow.textContent = `Módulo ${p.n} · Bloque ${g.id}: ${g.name}`;
      h1.before(eyebrow);

      const h2s = [...doc.querySelectorAll('h2')];
      if (h2s.length >= 3) {
        const toc = document.createElement('nav');
        toc.className = 'toc';
        toc.setAttribute('aria-label', 'En esta página');
        toc.innerHTML = h2s.map((h) => `<button type="button" data-target="${h.id}">${esc(h.textContent.replace(/^\d+\.\s*/, ''))}</button>`).join('');
        toc.addEventListener('click', (e) => {
          const b = e.target.closest('button');
          if (b) document.getElementById(b.dataset.target).scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        h1.after(toc);
      }
    }
  }

  function renderPage(p) {
    const i = readable.indexOf(p);
    const prev = readable[i - 1];
    const next = readable[i + 1];
    const link = (q, cls, label) => (q ? `<a class="${cls}" href="#/${q.id}"><small>${label}</small><span>${esc(q.title)}</span></a>` : '');

    app.innerHTML = `
      <div class="wrap">
        <article class="doc" id="doc">${window.marked.parse(p.md, { gfm: true })}</article>
        <div class="doc-actions" id="actions"></div>
        <nav class="pager" aria-label="Navegación entre páginas">${link(prev, 'prev', 'Anterior')}${link(next, 'next', 'Siguiente')}</nav>
      </div>`;

    decorate(document.getElementById('doc'), p);

    if (p.kind === 'module') {
      const box = document.getElementById('actions');
      const paint = () => {
        const done = isDone(p.id);
        box.innerHTML = `<button type="button" class="btn${done ? ' btn-ghost' : ''}" aria-pressed="${done}">${done ? 'Completado ✓ · Deshacer' : 'Marcar módulo como completado'}</button>`;
      };
      paint();
      box.addEventListener('click', (e) => {
        if (!e.target.closest('button')) return;
        setDone(p.id, !isDone(p.id));
        paint();
        buildMenu(p.id);
      });
    }
  }

  function renderSoon(p) {
    app.innerHTML = `<div class="wrap"><div class="notice"><h1>Módulo ${p.n}: próximamente</h1><p>Este módulo se publica cuando completes el anterior y lo pidas.</p><a class="btn" href="#/">Volver al inicio</a></div></div>`;
  }

  /* ---------- Router ---------- */

  let lastId = null;

  function route() {
    const id = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    const p = pages.find((x) => x.id === id);
    const current = p ? p.id : '';

    buildMenu(current);
    setMenu(false);

    if (!p) { renderHome(); document.title = 'AI Design · Curso de diseño de producto'; }
    else if (!p.md) { renderSoon(p); document.title = `Próximamente · AI Design`; }
    else { renderPage(p); document.title = `${p.title} · AI Design`; }

    if (current !== lastId) window.scrollTo(0, 0);
    lastId = current;
    app.focus({ preventScroll: true });
  }

  window.addEventListener('hashchange', route);
  route();
})();
