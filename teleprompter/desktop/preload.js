const { contextBridge, ipcRenderer } = require('electron');
let onVoice = () => {}, onKey = () => {};
ipcRenderer.on('voice', (_, m) => onVoice(m));
ipcRenderer.on('key', (_, k) => onKey(k));
contextBridge.exposeInMainWorld('desktop', {
  mac: process.platform === 'darwin',
  hide: on => ipcRenderer.send('hide', !!on),
  voiceFeed: samples => ipcRenderer.send('feed', samples),
  voiceReset: () => ipcRenderer.send('reset'),
  onVoice: f => { onVoice = f; },
  onKey: f => { onKey = f; }
});
