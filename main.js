const { app, BrowserWindow } = require('electron')

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 420,
    height: 200,
    frame: false,         // no OS frame (looks like a widget)
    transparent: true,    // allow your rounded/blur design
    alwaysOnTop: true,    // floats above other windows
    webPreferences: {
      nodeIntegration: false,
    },
  })

  win.loadFile('index.html')
})
