const { app, BrowserWindow, shell } = require('electron');

const DIARY_URL = 'https://alla83239-coder.github.io/mezhdu-strok-ot-serdtsa/lichnyy-dnevnik-v2/?source=desktop-personal';
const TRUSTED_HOST = 'alla83239-coder.github.io';
const TRUSTED_PATH = '/mezhdu-strok-ot-serdtsa/lichnyy-dnevnik-v2/';

function isTrustedDiaryUrl(rawUrl) {
  try {
    const url = new URL(rawUrl);
    return url.protocol === 'https:' &&
      url.hostname === TRUSTED_HOST &&
      url.pathname.startsWith(TRUSTED_PATH);
  } catch {
    return false;
  }
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 940,
    minWidth: 980,
    minHeight: 680,
    show: false,
    backgroundColor: '#f5f0e9',
    title: 'Между строк — Личный дневник',
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  win.once('ready-to-show', () => win.show());
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://') || url.startsWith('mailto:')) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (event, url) => {
    if (isTrustedDiaryUrl(url)) return;
    event.preventDefault();
    if (url.startsWith('https://') || url.startsWith('mailto:')) shell.openExternal(url);
  });
  win.loadURL(DIARY_URL);
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
