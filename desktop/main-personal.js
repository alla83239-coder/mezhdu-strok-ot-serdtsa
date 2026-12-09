const { app, BrowserWindow, shell, dialog } = require('electron');
const path = require('node:path');
const { autoUpdater } = require('electron-updater');

const DIARY_URL = 'https://alla83239-coder.github.io/mezhdu-strok-ot-serdtsa/lichnyy-dnevnik-v2/?source=desktop-personal';
const TRUSTED_HOST = 'alla83239-coder.github.io';
const TRUSTED_PATH = '/mezhdu-strok-ot-serdtsa/lichnyy-dnevnik-v2/';

// Keep the same Chromium profile directory used by the previous desktop build.
// This preserves localStorage and other browser data when switching installers.
app.setPath('userData', path.join(app.getPath('appData'), 'mezhdu-strok-desktop'));

let mainWindow = null;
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
  mainWindow.on('closed', () => { mainWindow = null; });
  mainWindow.loadURL(DIARY_URL);
}

function configureUpdater() {
  if (!app.isPackaged) return;

  // Personal-only release channel; universal/public releases are ignored.
  autoUpdater.channel = 'personal';
  autoUpdater.allowPrerelease = true;
  autoUpdater.allowDowngrade = false;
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
      title: 'Доступно обновление',
      message: 'Обновление личного дневника загружено.',
      detail: 'Записи и настройки хранятся отдельно от файлов приложения и сохраняются при обновлении.'
    });
    if (result.response === 0) autoUpdater.quitAndInstall();
    else updatePromptShown = false;
  });

  autoUpdater.on('error', error => {
    console.error('Personal diary updater error:', error);
  });

  const checkForUpdates = () => {
    autoUpdater.checkForUpdates().catch(error => {
      console.error('Personal diary update check failed:', error);
    });
  };

  setTimeout(checkForUpdates, 10000);
  setInterval(checkForUpdates, 4 * 60 * 60 * 1000);
}

app.whenReady().then(() => {
  createWindow();
  configureUpdater();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
