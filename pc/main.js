// Abre o jogo em uma janela própria no Windows. O progresso fica em %APPDATA%\paginas-errantes.
const { app, BrowserWindow, Menu, shell } = require('electron'), path = require('path');
app.setName('paginas-errantes'); app.setPath('userData', path.join(app.getPath('appData'), 'paginas-errantes'));
let jan = null;
if (!app.requestSingleInstanceLock()) app.quit(); // duas janelas gravariam uma por cima da outra
else {
  app.on('second-instance', () => { if (jan) { if (jan.isMinimized()) jan.restore(); jan.focus(); } });
  app.whenReady().then(() => {
    Menu.setApplicationMenu(null);
    jan = new BrowserWindow({ width: 1280, height: 760, minWidth: 480, minHeight: 400, show: false, backgroundColor: '#1a1830', icon: path.join(__dirname, 'icone.png'), title: 'Páginas Errantes', webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false } });
    const w = jan.webContents, fora = u => { if (/^https:\/\//.test(u)) shell.openExternal(u); };
    w.setWindowOpenHandler(({ url }) => { fora(url); return { action: 'deny' }; });
    w.on('will-navigate', (e, u) => { if (!u.startsWith('file:')) { e.preventDefault(); fora(u); } });
    w.on('before-input-event', (e, i) => { if (i.type !== 'keyDown') return; if (i.key === 'F11' || (i.alt && i.key === 'Enter')) { jan.setFullScreen(!jan.isFullScreen()); e.preventDefault(); } });
    jan.once('ready-to-show', () => { jan.maximize(); jan.show(); });
    jan.loadFile(path.join(__dirname, 'web', 'index.html'));
  });
  app.on('window-all-closed', () => app.quit());
}
