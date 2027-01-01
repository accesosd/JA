// Proceso aparte que convierte audio (16 kHz, mono) en texto, sin internet.
const port = process.parentPort;
// rutas relativas: el motor WASM no entiende rutas absolutas de Windows
process.chdir(process.argv[2]);
const r = require('sherpa-onnx').createOnlineRecognizer({
  featConfig: { sampleRate: 16000, featureDim: 80 },
  modelConfig: {
    transducer: { encoder: './encoder.onnx', decoder: './decoder.onnx', joiner: './joiner.onnx' },
    tokens: './tokens.txt', numThreads: 1, provider: 'cpu', debug: 0
  },
  decodingMethod: 'greedy_search',
  enableEndpoint: 1, rule1MinTrailingSilence: 2.4, rule2MinTrailingSilence: 1.2, rule3MinUtteranceLength: 20
});
let s = r.createStream(), before = '', prev = '';
port.on('message', ({ data }) => {
  if (data === 'reset') { s.free(); s = r.createStream(); before = prev = ''; return; }
  s.acceptWaveform(16000, data);
  while (r.isReady(s)) r.decode(s);
  const text = r.getResult(s).text.trim();
  if (text && text !== prev) { prev = text; port.postMessage({ text: before + ' ' + text }); }
  if (r.isEndpoint(s)) { if (text) before = text.split(/\s+/).slice(-6).join(' '); prev = ''; r.reset(s); }
});
