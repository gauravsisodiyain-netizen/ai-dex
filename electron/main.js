const { app, BrowserWindow, session, shell } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1380,
    height: 860,
    minWidth: 720,
    minHeight: 540,
    title: 'AI Dex',
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      webviewTag: true
    }
  });

  win.loadFile(path.join(__dirname, '..', 'www', 'index.html'));

  // Open external links in default browser only when requested explicitly outside webviews
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('http://') || url.startsWith('https://')) {
      shell.openExternal(url);
    }
    return { action: 'deny' };
  });
}

// Keep a clean standard Chrome-like User-Agent so AI login pages (Google, Claude, ChatGPT) work smoothly
app.whenReady().then(() => {
  const cleanUA = session.defaultSession
    .getUserAgent()
    .replace(/\sElectron\/[\d.]+/i, '')
    .replace(/\sai-dex\/[\d.]+/i, '');
  app.userAgentFallback = cleanUA;

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
