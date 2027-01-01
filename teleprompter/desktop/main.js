const { app, BrowserWindow, Menu, globalShortcut, ipcMain, screen, session, systemPreferences, utilityProcess } = require('electron');
const path = require('path');

let main = null, floating = null, hide = true, voice = null, closing = false;
const mac = process.platform === 'darwin';
const KEYS = mac ? { 'Control+Shift+Space': 'play', 'Control+Alt+Up': 'prev', 'Control+Alt+Down': 'next' } : { 'Control+Shift+Space': 'play', 'Control+Shift+PageUp': 'prev', 'Control+Shift+PageDown': 'next' };

// Windows deja la ventana fuera de cualquier captura o pantalla compartida
const protect = () => { for (const w of [main, floating]) if (w && !w.isDestroyed()) w.setContentProtection(hide); };

function startVoice() {
  const model = app.isPackaged ? path.join(process.resourcesPath, 'model') : path.join(__dirname, 'model');
  const p = voice = utilityProcess.fork(path.join(__dirname, 'voice.js'), [model]);
  p.on('message', m => main?.webContents.send('voice', m));
  p.on('exit', () => { if (voice === p) voice = null; if (!closing) main?.webContents.send('voice', { error: true }); });
}

function createMain() {
  main = new BrowserWindow({
    width: 1240, height: 820, minWidth: 420, minHeight: 500, title: 'Teleprompter',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), sandbox: true, spellcheck: false, backgroundThrottling: false }
  });
  const wc = main.webContents;
  wc.on('will-navigate', e => e.preventDefault());
  wc.setWindowOpenHandler(({ url }) => {
    if (url !== 'about:blank' && url !== '') return { action: 'deny' };
    const a = screen.getDisplayMatching(main.getBounds()).workArea, width = Math.min(700, a.width);
    return { action: 'allow', overrideBrowserWindowOptions: {
      width, height: 300, x: Math.round(a.x + (a.width - width) / 2), y: a.y,
      minWidth: 320, minHeight: 160, alwaysOnTop: true, minimizable: false, fullscreenable: false,
      webPreferences: { sandbox: true, spellcheck: false, backgroundThrottling: false }
    } };
  });
  wc.on('did-create-window', w => {
    floating = w;
    w.setAlwaysOnTop(true, 'screen-saver');   // también sobre presentaciones a pantalla completa
    if (mac) w.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
    protect(); w.on('show', protect);
    w.webContents.on('will-navigate', e => e.preventDefault());
    w.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
    for (const [k, v] of Object.entries(KEYS)) globalShortcut.register(k, () => main?.webContents.send('key', v));
    w.on('closed', () => { floating = null; globalShortcut.unregisterAll(); });
  });
  wc.on('context-menu', (_, p) => {
    if (p.isEditable) Menu.buildFromTemplate([
      { role: 'undo', label: 'Deshacer' }, { type: 'separator' }, { role: 'cut', label: 'Cortar' },
      { role: 'copy', label: 'Copiar' }, { role: 'paste', label: 'Pegar' }, { role: 'selectAll', label: 'Seleccionar todo' }
    ]).popup({ window: main });
  });
  main.on('show', protect);
  main.on('closed', () => { main = null; closing = true; app.quit(); });
  protect();
  main.loadFile('index.html');
}

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { if (main) { if (main.isMinimized()) main.restore(); main.focus(); } });
  ipcMain.on('hide', (_, on) => { hide = on; protect(); });
  ipcMain.on('feed', (_, samples) => voice?.postMessage(samples));
  ipcMain.on('reset', () => { if (!voice) startVoice(); voice.postMessage('reset'); });
  app.whenReady().then(() => {
    // en Mac, copiar y pegar con el teclado dependen del menú
    Menu.setApplicationMenu(mac ? Menu.buildFromTemplate([{ role: 'appMenu' }, { role: 'editMenu' }, { role: 'windowMenu' }]) : null);
    // solo el micrófono; nada de cámara, ubicación ni avisos
    session.defaultSession.setPermissionRequestHandler(async (_, what, ok, d) => {
      if (what !== 'media' || (d.mediaTypes || []).includes('video')) return ok(false);
      if (!mac || app.commandLine.hasSwitch('use-fake-device-for-media-stream')) return ok(true);
      ok(await systemPreferences.askForMediaAccess('microphone'));
    });
    session.defaultSession.setPermissionCheckHandler((_, what) => what === 'media');
    startVoice(); createMain();
  });
  app.on('window-all-closed', () => app.quit());
  app.on('before-quit', () => { closing = true; });
  app.on('will-quit', () => { globalShortcut.unregisterAll(); voice?.kill(); });
}
