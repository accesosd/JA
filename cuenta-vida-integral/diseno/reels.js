// Genera los reels de texto animado: node reels.js  (requiere Playwright + ffmpeg)
// Lee reels-escenas.json (extraído de los guiones) y crea png/reels/<id>.mp4
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const { HANDLE, PILARES, REELS } = require('./contenido');

const ESCENAS = JSON.parse(fs.readFileSync(path.join(__dirname, 'reels-escenas.json'), 'utf8'));
const OUT = path.join(__dirname, 'png', 'reels');
const CREAM = '#F3EDE3', INK = '#1E252B';
const fontB64 = fs.readFileSync(path.join(__dirname, 'fonts/Fraunces-Variable.woff2')).toString('base64');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

function cuadro(pilarKey, texto, idx, total) {
  const p = PILARES[pilarKey];
  const esVerso = /[“"«]/.test(texto) || /\d+:\d+/.test(texto);
  const bg = esVerso ? INK : p.color;
  const partes = texto.split(' · ');
  const largo = texto.length;
  const fs_ = largo < 40 ? 104 : largo < 70 ? 88 : largo < 110 ? 74 : 62;
  const cuerpo = partes.map((t, i) => {
    const ref = /^[0-9A-ZÁÉÍÓÚ][\wáéíóúñ ]* \d+:\d+(-\d+)?$/.test(t.trim());
    return ref
      ? `<p style="margin-top:44px;font-family:Inter;font-weight:600;font-size:40px;letter-spacing:.04em;opacity:.85">${esc(t)} · RVR1960</p>`
      : `<p class="serif" style="font-weight:${esVerso ? 600 : 800};font-size:${i === 0 ? fs_ : Math.round(fs_ * 0.7)}px;line-height:1.12;${i ? 'margin-top:40px;opacity:.9' : ''}">${esc(t)}</p>`;
  }).join('');
  const barra = Array.from({ length: total }, (_, i) => `<span style="flex:1;height:6px;border-radius:3px;background:${CREAM};opacity:${i <= idx ? .95 : .3}"></span>`).join('');
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
  @font-face{font-family:'Fraunces';src:url(data:font/woff2;base64,${fontB64}) format('woff2');font-weight:100 900;}
  *{margin:0;padding:0;box-sizing:border-box} html,body{width:1080px;height:1920px;overflow:hidden}
  body{background:${bg};color:${CREAM};font-family:Inter,sans-serif;position:relative}
  .serif{font-family:'Fraunces',serif;font-variation-settings:'opsz' 144;letter-spacing:-0.012em}
  </style></head><body>
  <div style="position:absolute;top:250px;left:96px;right:96px;display:flex;gap:10px">${barra}</div>
  <div style="position:absolute;top:300px;left:96px;font-weight:600;font-size:28px;letter-spacing:.16em;text-transform:uppercase;display:flex;align-items:center;gap:14px"><span style="width:16px;height:16px;border-radius:50%;background:${CREAM}"></span>${p.nombre}</div>
  ${esVerso ? `<div class="serif" style="position:absolute;left:70px;top:420px;font-size:380px;line-height:1;opacity:.12;font-weight:800">“</div>` : ''}
  <div style="position:absolute;left:96px;right:110px;top:50%;transform:translateY(-50%)">${cuerpo}</div>
  <div style="position:absolute;left:96px;bottom:420px;font-size:32px;font-weight:600;opacity:.9">${HANDLE}</div>
  </body></html>`;
}

function audio(dur, file) {
  // Pad suave sintetizado (acorde de La menor con trémolo lento): libre de derechos.
  const f = [220, 261.63, 329.63, 440];
  const expr = '(' + f.map((x) => `sin(2*PI*${x}*t)`).join('+') + ')*0.045*(0.75+0.25*sin(2*PI*0.15*t))';
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'lavfi', '-i', `aevalsrc=${expr}:s=44100:d=${dur}`,
    '-af', `lowpass=f=1800,afade=t=in:d=1.5,afade=t=out:st=${dur - 2}:d=2`, '-c:a', 'aac', '-b:a', '128k', file]);
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const SOLO = process.argv.slice(2);
  for (const r of REELS.filter((x) => !SOLO.length || SOLO.includes(x.id.slice(0, 2)))) {
    const num = r.id.slice(0, 2);
    const esc_ = ESCENAS[num];
    if (!esc_) { console.log('Sin guion para', r.id); continue; }
    const tmp = path.join(OUT, '_tmp', r.id);
    fs.rmSync(tmp, { recursive: true, force: true });
    fs.mkdirSync(tmp, { recursive: true });
    const clips = [];
    for (let i = 0; i < esc_.escenas.length; i++) {
      const e = esc_.escenas[i];
      const png = path.join(tmp, `${String(i).padStart(2, '0')}.png`);
      await page.setContent(cuadro(r.pilar, e.texto, i, esc_.escenas.length), { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: png });
      const clip = png.replace('.png', '.mp4');
      const frames = e.dur * 30;
      execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-loop', '1', '-i', png, '-t', String(e.dur),
        '-vf', `zoompan=z='1+0.04*on/${frames}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${frames}:s=1080x1920:fps=30,fade=t=in:d=0.35,fade=t=out:st=${e.dur - 0.35}:d=0.35`,
        '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-r', '30', clip]);
      clips.push(clip);
    }
    const lista = path.join(tmp, 'lista.txt');
    fs.writeFileSync(lista, clips.map((c) => `file '${c}'`).join('\n'));
    const dur = esc_.escenas.reduce((a, e) => a + e.dur, 0);
    const wav = path.join(tmp, 'audio.m4a');
    audio(dur, wav);
    const mp4 = path.join(OUT, `${r.id}.mp4`);
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lista, '-i', wav,
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-r', '30', '-c:a', 'copy', '-shortest',
      '-movflags', '+faststart', mp4]);
    console.log('OK', mp4, dur + 's');
  }
  await browser.close();
  fs.rmSync(path.join(OUT, '_tmp'), { recursive: true, force: true });
})();
// Uso: node reels.js        → todos
//      node reels.js 01 05  → solo esos
