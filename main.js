const { app, BrowserWindow, session } = require('electron')
const path = require('node:path')

function createWindow () {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  })

  win.loadURL('https://music.ak1ra.de5.net/')

  // Ascolta l'evento di download
  win.webContents.session.on('will-download', (event, item, webContents) => {
    // Ottieni la directory di download predefinita del sistema (solitamente ~/Downloads)
    const savePath = path.join(app.getPath('downloads'), item.getFilename())
    
    // Imposta direttamente il percorso di salvataggio, Electron non mostrerà la finestra di dialogo
    item.setSavePath(savePath)

    item.on('done', (event, state) => {
      if (state === 'completed') {
        console.log('Download completato:', savePath)
      } else {
        console.log('Download fallito:', state)
      }
    })
  })
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
