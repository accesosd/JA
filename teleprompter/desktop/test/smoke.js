// Prueba la app real: voz grabada como micrófono, ventana flotante y (en Windows) invisibilidad en capturas.
// Uso: node test/smoke.js <ejecutable>
const { _electron } = require('playwright-core'), path = require('path'), fs = require('fs'), { execFileSync } = require('child_process');
const assert = require('assert'), wav = path.join(__dirname, 'voz.wav');
const wait = ms => new Promise(r => setTimeout(r, ms));
const until = async (f, what, ms = 40000) => { const t = Date.now(); while (!await f()) { if (Date.now() - t > ms) throw new Error('No ocurrió: ' + what); await wait(250); } console.log('ok  ' + what); };
// Cuenta los píxeles magenta de la pantalla
function magenta() {
  if (process.platform === 'darwin') {
    execFileSync('screencapture', ['-x', '/tmp/c.png']); execFileSync('sips', ['-s', 'format', 'bmp', '/tmp/c.png', '--out', '/tmp/c.bmp']);
    const b = fs.readFileSync('/tmp/c.bmp'), off = b.readUInt32LE(10), w = b.readInt32LE(18), h = Math.abs(b.readInt32LE(22)), bpp = b.readUInt16LE(28) / 8, row = Math.ceil(w * bpp / 4) * 4;
    let n = 0;
    for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 8) { const i = off + y * row + x * bpp; if (b[i + 2] > 200 && b[i + 1] < 90 && b[i] > 200) n++; }
    return n;
  }
  const ps = `Add-Type -AssemblyName System.Windows.Forms,System.Drawing
$b=[System.Windows.Forms.Screen]::PrimaryScreen.Bounds; $i=New-Object System.Drawing.Bitmap $b.Width,$b.Height
[System.Drawing.Graphics]::FromImage($i).CopyFromScreen($b.Location,[System.Drawing.Point]::Empty,$b.Size); $n=0
for($x=0;$x -lt $b.Width;$x+=8){for($y=0;$y -lt $b.Height;$y+=8){$c=$i.GetPixel($x,$y); if($c.R -gt 240 -and $c.G -lt 15 -and $c.B -gt 240){$n++}}}; $n`;
  return +execFileSync('powershell', ['-NoProfile', '-Command', ps]).toString().trim();
}
// Si la voz falla, separa las causas: micrófono, reloj de audio o motor de reconocimiento
async function diagnose(app, p, w) {
  console.log('diag palabras:', await w.locator('.said').count(), 'mensaje:', await w.textContent('.msg'), 'botón:', await w.textContent('.play'));
  console.log('diag micro:', JSON.stringify(await p.evaluate(async () => {
    const out = {};
    for (const rate of [16000, undefined]) try {
      const m = await navigator.mediaDevices.getUserMedia({ audio: true }), c = new AudioContext(rate ? { sampleRate: rate } : {});
      const a = c.createAnalyser(), b = new Float32Array(a.fftSize); c.createMediaStreamSource(m).connect(a);
      const t0 = c.currentTime; let peak = 0;
      for (let i = 0; i < 40; i++) { await new Promise(r => setTimeout(r, 100)); a.getFloatTimeDomainData(b); for (const v of b) peak = Math.max(peak, Math.abs(v)); }
      out[rate || 'normal'] = { estado: c.state, avanza: c.currentTime - t0, pico: peak, pista: m.getTracks()[0].label };
      m.getTracks().forEach(t => t.stop()); c.close();
    } catch (e) { out[rate || 'normal'] = String(e); }
    return out;
  })));
  const raw = fs.readFileSync(wav), from = 44, step = 22050 / 16000, pcm = [];
  for (let i = 0; from + 2 * Math.floor(i * step) + 1 < raw.length; i++) pcm.push(raw.readInt16LE(from + 2 * Math.floor(i * step)) / 32768);
  console.log('diag motor:', await p.evaluate(async pcm => {
    let last = ''; desktop.onVoice(m => { last = JSON.stringify(m); }); desktop.voiceReset();
    const s = new Float32Array([...pcm, ...Array(16000).fill(0)]);
    for (let i = 0; i < s.length; i += 1600) desktop.voiceFeed(s.slice(i, i + 1600));
    await new Promise(r => setTimeout(r, 10000)); return last || 'sin respuesta';
  }, pcm));
}
(async () => {
  const args = ['--use-fake-device-for-media-stream', '--use-file-for-fake-audio-capture=' + wav];
  if (process.platform === 'linux') args.push('--no-sandbox');
  if (process.platform === 'darwin') args.push('--disable-features=AudioServiceSandbox');   // el audio aislado no puede leer el archivo de prueba
  const exe = process.argv[2];
  const app = await _electron.launch(exe ? { executablePath: path.resolve(exe), args } : { args: [path.join(__dirname, '..'), ...args] });
  try {
    const p = await app.firstWindow();
    p.on('pageerror', e => { console.error(e); process.exitCode = 1; });
    await p.fill('#text', 'No preguntes qué puede hacer tu país por ti, pregunta qué puedes hacer tú por tu país.\n' + 'Texto que nadie ha leído todavía.\n'.repeat(8));
    await p.uncheck('#count');
    const [w] = await Promise.all([app.waitForEvent('window'), p.click('#float')]);
    await w.waitForSelector('.roll span');
    const info = await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows().map(w => [w.isAlwaysOnTop(), w.isContentProtected?.()]));
    console.log('ventanas [encima, protegida]:', JSON.stringify(info));
    assert(info.some(i => i[0]), 'la flotante debe quedar encima');
    await w.click('.play');
    await until(async () => await w.locator('.said').count() >= 16, 'el texto sigue la voz').catch(async e => { await diagnose(app, p, w); throw e; });
    assert(await w.locator('.said').count() <= 18, 'no debe pasarse de lo leído');
    assert(await w.locator('.msg').isHidden(), 'sin mensajes de error');
    await w.screenshot({ path: path.join(__dirname, '..', 'dist', 'flotante.png') }).catch(() => {});
    await w.click('.play');
    if (process.platform !== 'linux') {
      for (const x of [p, w]) await x.evaluate(() => { const d = document.createElement('div'); d.style.cssText = 'position:fixed;inset:0;z-index:99;background:#f0f;pointer-events:none'; document.body.append(d); });
      await p.evaluate(() => document.getElementById('hide').click()); await wait(1500);
      const seen = magenta(); console.log('píxeles visibles sin ocultar:', seen); assert(seen > 500, 'sin protección debe verse');
      await p.evaluate(() => document.getElementById('hide').click()); await wait(1500);
      const gone = magenta(); console.log('píxeles visibles al ocultar:', gone); 
      if (process.platform === 'darwin') console.log(gone ? 'AVISO: en este macOS SÍ aparece en la captura' : 'ok  no aparece en la captura de este macOS');
      else assert.equal(gone, 0);
      if (!gone) console.log('ok  no aparece en la captura de pantalla');
    }
  } finally { await app.close(); }
})().catch(e => { console.error(e); process.exit(1); });
