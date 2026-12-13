const { app, BrowserWindow, ipcMain, dialog, shell } = require('electron');
const { autoUpdater } = require('electron-updater');

const PERSONAL_DIARY_URL = 'https://alla83239-coder.github.io/mezhdu-strok-ot-serdtsa/lichnyy-dnevnik-v2/?source=desktop';
const TRUSTED_HOST = 'alla83239-coder.github.io';
const TRUSTED_PATH = '/mezhdu-strok-ot-serdtsa/lichnyy-dnevnik-v2/';
let mainWindow;
let updatePromptShown = false;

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
  mainWindow = new BrowserWindow({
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

  mainWindow.once('ready-to-show', () => mainWindow.show());
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://') || url.startsWith('mailto:')) shell.openExternal(url);
    return { action: 'deny' };
  });
  mainWindow.webContents.on('will-navigate', (event, url) => {
    if (isTrustedDiaryUrl(url)) return;
    event.preventDefault();
    if (url.startsWith('https://') || url.startsWith('mailto:')) shell.openExternal(url);
  });
  mainWindow.loadURL(PERSONAL_DIARY_URL);
  mainWindow.on('closed', () => { mainWindow = null; });
}

ipcMain.handle('app:version', () => app.getVersion());

app.whenReady().then(() => {
  createWindow();
  if (app.isPackaged) {
    autoUpdater.autoDownload = true;
    autoUpdater.autoInstallOnAppQuit = true;
    autoUpdater.on('update-downloaded', async () => {
      if (!mainWindow || updatePromptShown) return;
      updatePromptShown = true;
      const result = await dialog.showMessageBox(mainWindow, {
        type: 'info',
        buttons: ['Перезапустить и обновить', 'Позже'],
        defaultId: 0,
        cancelId: 1,
        title: 'Дневник обновлён',
        message: 'Новая версия приложения уже загружена.',
        detail: 'Можно установить её сейчас. Записи дневника сохраняются в профиле приложения.'
      });
      if (result.response === 0) autoUpdater.quitAndInstall();
      else updatePromptShown = false;
    });
    autoUpdater.on('error', (error) => {
      console.error('Updater error:', error);
    });
    const check = () => autoUpdater.checkForUpdates().catch(error => {
      console.error('Update check failed:', error);
    });
    setTimeout(check, 8000);
    setInterval(check, 4 * 60 * 60 * 1000);
  }
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
