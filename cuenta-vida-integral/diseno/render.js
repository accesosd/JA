// Genera los PNG de la cuenta: node render.js
// Requiere Playwright con Chromium. Salida en ./png
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { BRAND, HANDLE, NOMBRE_PERFIL, PILARES, PIEZAS, REELS } = require('./contenido');

const OUT = path.join(__dirname, 'png');
const CREAM = '#F3EDE3', INK = '#1E252B', MUTED = '#4A525A';
const fontB64 = fs.readFileSync(path.join(__dirname, 'fonts/Fraunces-Variable.woff2')).toString('base64');
const ORDEN_ANILLO = ['liderazgo', 'familia', 'jovenes', 'educacion', 'espiritualidad', 'finanzas'];

// ---------- gráficos ----------
function anillo(size, stroke, opts = {}) {
  const r = (size - stroke) / 2, c = size / 2, gap = opts.gap ?? 9;
  const arcs = ORDEN_ANILLO.map((k, i) => {
    const a0 = (-90 + i * 60 + gap / 2) * Math.PI / 180, a1 = (-90 + (i + 1) * 60 - gap / 2) * Math.PI / 180;
    const p = (a) => `${(c + r * Math.cos(a)).toFixed(2)} ${(c + r * Math.sin(a)).toFixed(2)}`;
    const col = opts.mono || PILARES[k].color;
    return `<path d="M ${p(a0)} A ${r} ${r} 0 0 1 ${p(a1)}" stroke="${col}" stroke-width="${stroke}" fill="none" stroke-linecap="round"/>`;
  }).join('');
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${arcs}</svg>`;
}

const ICONOS = {
  brujula: '<circle cx="12" cy="12" r="9.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  casa: '<path d="M3 11.5L12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5.5h4V20"/>',
  chispa: '<path d="M12 2.5l2 7.5 7.5 2-7.5 2-2 7.5-2-7.5-7.5-2 7.5-2z"/>',
  libro: '<path d="M2.5 5.5c3.2-1.2 6.6-1 9.5 1v13c-2.9-2-6.3-2.2-9.5-1z"/><path d="M21.5 5.5c-3.2-1.2-6.6-1-9.5 1v13c2.9-2 6.3-2.2 9.5-1z"/>',
  sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
  semilla: '<path d="M12 21v-9"/><path d="M12 12c0-4.4 3.1-7.5 8-7.5 0 4.9-3.1 7.5-8 7.5z"/><path d="M12 14.5c0-3.3-2.3-5.5-6.5-5.5 0 3.3 2.3 5.5 6.5 5.5z"/>',
};
const icono = (k, size, color, sw = 1.6) => k === 'anillo' ? anillo(size, size * 0.11, { mono: color }) :
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${ICONOS[k]}</svg>`;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>');

// ---------- plantilla base ----------
function pagina(w, h, bg, body, extraCss = '') {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
  @font-face{font-family:'Fraunces';src:url(data:font/woff2;base64,${fontB64}) format('woff2');font-weight:100 900;}
  *{margin:0;padding:0;box-sizing:border-box}
  html,body{width:${w}px;height:${h}px;overflow:hidden}
  body{background:${bg};font-family:'Inter',sans-serif;color:${INK};position:relative;-webkit-font-smoothing:antialiased}
  .serif{font-family:'Fraunces',serif;font-variation-settings:'opsz' 144;letter-spacing:-0.012em}
  .tag{display:inline-flex;align-items:center;gap:16px;font-weight:600;font-size:26px;letter-spacing:.16em;text-transform:uppercase}
  .dot{width:16px;height:16px;border-radius:50%}
  .head{position:absolute;top:84px;left:96px;right:96px;display:flex;justify-content:space-between;align-items:center}
  .foot{position:absolute;bottom:80px;left:96px;right:96px;display:flex;justify-content:space-between;align-items:center;font-size:28px;font-weight:600}
  .brand{display:flex;align-items:center;gap:16px}
  .num{font-size:26px;font-weight:600;letter-spacing:.08em;opacity:.6}
  ${extraCss}</style></head><body>${body}</body></html>`;
}

function cabecera(pilarKey, idx, total, color) {
  const p = PILARES[pilarKey];
  return `<div class="head" style="color:${color}"><span class="tag"><span class="dot" style="background:${color === CREAM ? CREAM : p.color}"></span>${p.nombre}</span><span class="num">${idx}/${total}</span></div>`;
}
function pie(color, derecha = '') {
  return `<div class="foot" style="color:${color}"><span class="brand">${anillo(44, 6, color === CREAM ? { mono: CREAM } : {})}${HANDLE}</span><span>${derecha}</span></div>`;
}

// ---------- láminas 1080×1350 ----------
function lamina(pieza, l, i) {
  const total = pieza.laminas.length, idx = i + 1;
  const pk = l.pilar || pieza.pilar, acc = PILARES[pk].color, base = PILARES[pieza.pilar].color;
  switch (l.t) {
    case 'portada':
      return pagina(1080, 1350, base, `
        <div style="position:absolute;right:-220px;top:-220px;opacity:.16">${anillo(760, 70, { mono: CREAM })}</div>
        ${cabecera(pieza.pilar, idx, total, CREAM)}
        <div style="position:absolute;left:96px;right:120px;top:340px;color:${CREAM}">
          <h1 class="serif" style="font-weight:800;font-size:${l.titulo.length > 34 ? 104 : 118}px;line-height:1.02">${esc(l.titulo)}</h1>
          <p style="margin-top:44px;font-size:44px;line-height:1.3;opacity:.86">${esc(l.sub || '')}</p>
        </div>
        ${pie(CREAM, 'Desliza →')}`);
    case 'punto':
      return pagina(1080, 1350, CREAM, `
        <div style="position:absolute;left:0;top:0;bottom:0;width:22px;background:${acc}"></div>
        ${cabecera(pk, idx, total, INK)}
        <div style="position:absolute;left:96px;right:110px;top:47%;transform:translateY(-50%)">
          ${l.n ? `<div class="serif" style="font-weight:800;font-size:${l.n.length > 2 ? 120 : 170}px;line-height:1;color:${acc};margin-bottom:36px">${esc(l.n)}</div>` : ''}
          <h2 class="serif" style="font-weight:800;font-size:${l.titulo.length > 36 ? 76 : 88}px;line-height:1.05">${esc(l.titulo)}</h2>
          ${l.texto ? `<p style="margin-top:40px;font-size:44px;line-height:1.42;color:${MUTED}">${esc(l.texto)}</p>` : ''}
          ${l.ref ? `<p style="margin-top:44px;font-size:32px;font-weight:600;color:${acc};letter-spacing:.02em">— ${esc(l.ref)}</p>` : ''}
        </div>
        ${pie(INK, idx < total ? '→' : '')}`);
    case 'verso': {
      const [txt, ref] = l.v, n = txt.length;
      const fs_ = n < 90 ? 74 : n < 150 ? 62 : 52;
      return pagina(1080, 1350, acc, `
        ${cabecera(pk, idx, total, CREAM)}
        <div class="serif" style="position:absolute;left:70px;top:150px;font-size:420px;line-height:1;color:${CREAM};opacity:.14;font-weight:800">“</div>
        <div style="position:absolute;left:96px;right:110px;top:50%;transform:translateY(-50%);color:${CREAM}">
          <p class="serif" style="font-weight:600;font-size:${fs_}px;line-height:1.22">${esc(txt)}</p>
          <p style="margin-top:52px;font-size:34px;font-weight:600;letter-spacing:.04em">${esc(ref)} <span style="opacity:.65;font-weight:400">· RVR1960</span></p>
        </div>
        ${pie(CREAM, idx < total ? '→' : '')}`);
    }
    case 'paso':
      return pagina(1080, 1350, CREAM, `
        ${cabecera(pk, idx, total, INK)}
        <div style="position:absolute;left:96px;right:96px;top:300px;bottom:230px;border-radius:44px;background:${acc};padding:80px 76px;color:${CREAM};display:flex;flex-direction:column;justify-content:center">
          <div style="display:flex;align-items:center;gap:22px;font-size:28px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;opacity:.9">${icono('semilla', 46, CREAM, 1.8)}Paso de esta semana</div>
          <p class="serif" style="margin-top:48px;font-weight:600;font-size:60px;line-height:1.18">${esc(l.texto)}</p>
        </div>
        ${pie(INK, idx < total ? '→' : '')}`);
    case 'cta':
      return pagina(1080, 1350, INK, `
        <div style="position:absolute;left:50%;top:150px;transform:translateX(-50%)">${anillo(220, 22)}</div>
        <div style="position:absolute;left:96px;right:96px;top:470px;text-align:center;color:${CREAM}">
          <h2 class="serif" style="font-weight:800;font-size:92px;line-height:1.05">${esc(l.titulo)}</h2>
          <p style="margin-top:40px;font-size:40px;line-height:1.4;opacity:.8">${esc(l.texto)}</p>
          <div style="margin-top:70px;display:flex;justify-content:center;gap:28px;font-size:30px;font-weight:600;letter-spacing:.12em;text-transform:uppercase">
            <span style="padding:18px 30px;border:2px solid ${CREAM}55;border-radius:999px">Guarda</span>
            <span style="padding:18px 30px;border:2px solid ${CREAM}55;border-radius:999px">Comparte</span>
            <span style="padding:18px 30px;border-radius:999px;background:${CREAM};color:${INK}">Sigue</span>
          </div>
        </div>
        <div style="position:absolute;bottom:90px;left:0;right:0;text-align:center;color:${CREAM};font-size:36px;font-weight:600">${HANDLE}</div>`);
    case 'bienvenida': {
      const chips = ORDEN_ANILLO.map((k) => `<div style="display:flex;align-items:center;gap:22px;background:#fff;border-radius:28px;padding:26px 30px;font-size:34px;font-weight:600">
        <span style="width:74px;height:74px;border-radius:20px;background:${PILARES[k].color};display:grid;place-items:center">${icono(PILARES[k].icono, 44, CREAM)}</span>${PILARES[k].nombre}</div>`).join('');
      return pagina(1080, 1350, CREAM, `
        <div style="position:absolute;left:96px;right:96px;top:96px;display:flex;align-items:center;gap:30px">${anillo(120, 14)}
          <div><div style="font-size:28px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:${MUTED}">Bienvenido a</div>
          <div class="serif" style="font-weight:800;font-size:76px;line-height:1">${BRAND}</div></div></div>
        <p class="serif" style="position:absolute;left:96px;right:96px;top:300px;font-weight:600;font-size:56px;line-height:1.15">La vida entera, vista desde la Biblia.</p>
        <div style="position:absolute;left:96px;right:96px;top:520px;display:grid;grid-template-columns:1fr 1fr;gap:24px">${chips}</div>
        <div style="position:absolute;left:96px;right:96px;bottom:150px;border-top:3px solid ${INK};padding-top:36px;display:flex;justify-content:space-between;font-size:34px;font-weight:600">
          <span>Una idea</span><span>·</span><span>Un texto bíblico</span><span>·</span><span>Un paso concreto</span></div>
        <div style="position:absolute;left:96px;bottom:80px;font-size:28px;color:${MUTED}">Cada semana · ${HANDLE}</div>`);
    }
  }
  throw new Error('Tipo de lámina desconocido: ' + l.t);
}

// ---------- portadas de reel 1080×1920 ----------
function portadaReel(r) {
  const p = PILARES[r.pilar];
  return pagina(1080, 1920, p.color, `
    <div style="position:absolute;left:-260px;bottom:-200px;opacity:.14">${anillo(900, 80, { mono: CREAM })}</div>
    <div style="position:absolute;left:96px;right:96px;top:300px;color:${CREAM}"><span class="tag"><span class="dot" style="background:${CREAM}"></span>${p.nombre}</span></div>
    <div style="position:absolute;left:96px;right:110px;top:50%;transform:translateY(-50%);color:${CREAM}">
      <h1 class="serif" style="font-weight:800;font-size:${r.titulo.length > 36 ? 108 : 124}px;line-height:1.02">${esc(r.titulo)}</h1>
    </div>
    <div style="position:absolute;left:96px;bottom:420px;display:flex;align-items:center;gap:18px;color:${CREAM};font-size:32px;font-weight:600">${anillo(50, 7, { mono: CREAM })}${HANDLE}</div>`);
}

// ---------- perfil y destacadas ----------
const perfil = () => pagina(1080, 1080, CREAM, `
  <div style="position:absolute;inset:0;display:grid;place-items:center">${anillo(700, 74)}</div>
  <div class="serif" style="position:absolute;inset:0;display:grid;place-items:center;font-weight:800;font-size:250px;letter-spacing:-0.04em">VI</div>`);
const destacada = (k) => pagina(1080, 1920, PILARES[k].color, `<div style="position:absolute;inset:0;display:grid;place-items:center">${icono(PILARES[k].icono, 420, CREAM, 1.4)}</div>`);

// ---------- vistas previas ----------
const dataUrl = (f) => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');

function vistaFeed(tiles) {
  const grid = tiles.map((t) => `<div style="aspect-ratio:3/4;overflow:hidden;background:#ddd;position:relative">
    <img src="${dataUrl(t.f)}" style="width:100%;height:100%;object-fit:cover">
    ${t.tipo ? `<span style="position:absolute;top:10px;right:12px;background:#0008;color:#fff;font-size:15px;font-weight:600;padding:4px 10px;border-radius:8px">${t.tipo}</span>` : ''}</div>`).join('');
  return pagina(1080, 1880, '#fff', `
    <div style="padding:56px 48px 30px;display:flex;gap:48px;align-items:center">
      <img src="${dataUrl(path.join(OUT, 'perfil/foto-perfil.png'))}" style="width:190px;height:190px;border-radius:50%;border:1px solid #ddd">
      <div style="display:flex;gap:56px;font-size:30px;text-align:center"><div><b>10</b><br>publicaciones</div><div><b>0</b><br>seguidores</div><div><b>0</b><br>seguidos</div></div></div>
    <div style="padding:0 48px 26px;font-size:28px;line-height:1.4"><b>${NOMBRE_PERFIL}</b><br><span style="color:#777">Creador digital</span><br>
      Liderazgo · Familia · Jóvenes · Educación · Fe · Finanzas<br>La vida entera desde la Biblia.</div>
    <div style="padding:0 48px 30px;display:flex;gap:30px">${ORDEN_ANILLO.map((k) => `<div style="text-align:center;font-size:20px"><img src="${dataUrl(path.join(OUT, `destacadas/${k}.png`))}" style="width:120px;height:120px;border-radius:50%;object-fit:cover;border:4px solid #fff;outline:2px solid #ccc"><br>${PILARES[k].nombre}</div>`).join('')}</div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px">${grid}</div>`);
}

function vistaCarruseles(piezas) {
  const filas = piezas.map((p) => {
    const fs_ = fs.readdirSync(path.join(OUT, p.id)).sort();
    return `<div style="margin-bottom:40px"><div style="font-size:26px;font-weight:600;margin-bottom:14px">${p.id}</div>
      <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:12px">${fs_.map((f) => `<img src="${dataUrl(path.join(OUT, p.id, f))}" style="width:100%;border-radius:8px">`).join('')}</div></div>`;
  }).join('');
  return filas;
}

(async () => {
  // Borra solo lo que este script genera; png/reels (videos de reels.js) se conserva.
  for (const d of fs.existsSync(OUT) ? fs.readdirSync(OUT) : []) if (d !== 'reels') fs.rmSync(path.join(OUT, d), { recursive: true, force: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  async function shot(html, w, h, file) {
    await page.setViewportSize({ width: w, height: h });
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    await page.screenshot({ path: file });
  }

  await shot(perfil(), 1080, 1080, path.join(OUT, 'perfil/foto-perfil.png'));
  for (const k of ORDEN_ANILLO) await shot(destacada(k), 1080, 1920, path.join(OUT, `destacadas/${k}.png`));
  for (const p of PIEZAS) {
    for (let i = 0; i < p.laminas.length; i++) {
      await shot(lamina(p, p.laminas[i], i), 1080, 1350, path.join(OUT, p.id, String(i + 1).padStart(2, '0') + '.png'));
    }
  }
  for (const r of REELS) await shot(portadaReel(r), 1080, 1920, path.join(OUT, 'portadas-reels', r.id + '.png'));

  // Feed: lo más reciente arriba a la izquierda (publicación 10 → 01)
  const todas = [...PIEZAS.map((p) => ({ id: p.id, f: path.join(OUT, p.id, '01.png'), tipo: p.formato === 'carrusel' ? 'Carrusel' : '' })),
    ...REELS.map((r) => ({ id: r.id, f: path.join(OUT, 'portadas-reels', r.id + '.png'), tipo: 'Reel' }))]
    .sort((a, b) => b.id.localeCompare(a.id));
  await shot(vistaFeed(todas), 1080, 1880, path.join(OUT, '_vista-previa-feed.png'));

  const carr = PIEZAS.filter((p) => p.formato === 'carrusel');
  const htmlC = pagina(1600, 100, '#f4f4f4', `<div id="c" style="padding:40px">${vistaCarruseles(carr)}</div>`, 'html,body{height:auto;overflow:visible}');
  await page.setViewportSize({ width: 1600, height: 1000 });
  await page.setContent(htmlC, { waitUntil: 'load' });
  await page.locator('#c').screenshot({ path: path.join(OUT, '_vista-previa-carruseles.png') });

  await browser.close();
  console.log('Listo:', OUT);
})();
