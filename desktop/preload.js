const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('diaryDesktop', {
  openDiary: (edition) => ipcRenderer.invoke('diary:open', edition),
  getVersion: () => ipcRenderer.invoke('app:version')
});
