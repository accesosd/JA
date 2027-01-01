// Copia la página y descarga el modelo de voz (una sola vez) antes de empaquetar.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const NAME = 'sherpa-onnx-streaming-zipformer-es-kroko-2025-08-06';
const SHA = '31b2230a95d23290b308b393da930015a4b2105cb3abb9367aed35f7fcf29cf1';
const FILES = ['encoder.onnx', 'decoder.onnx', 'joiner.onnx', 'tokens.txt'];
process.chdir(__dirname);
fs.copyFileSync('../index.html', 'index.html');
(async () => {
  if (FILES.every(f => fs.existsSync(path.join('model', f)))) return;
  const r = await fetch(`https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/${NAME}.tar.bz2`);
  if (!r.ok) throw new Error('No se pudo descargar el modelo: ' + r.status);
  const data = Buffer.from(await r.arrayBuffer());
  if (require('crypto').createHash('sha256').update(data).digest('hex') !== SHA) throw new Error('El modelo descargado no coincide con el esperado');
  fs.rmSync('model', { recursive: true, force: true }); fs.mkdirSync('model');
  fs.writeFileSync('model/m.tar.bz2', data);
  // en Windows, el tar del sistema (bsdtar) entiende bz2; el de Git no siempre
  const tar = process.platform === 'win32' ? path.join(process.env.SystemRoot, 'System32', 'tar.exe') : 'tar';
  execFileSync(tar, ['-xjf', 'm.tar.bz2', '--strip-components=1'], { cwd: 'model', stdio: 'inherit' });
  fs.rmSync('model/m.tar.bz2');
  fs.copyFileSync('model/test_wavs/0.wav', 'test/voz.wav');
  fs.rmSync('model/test_wavs', { recursive: true });
})().catch(e => { console.error(e); process.exit(1); });
