const { app, BrowserWindow } = require('electron');
const { bindSmartSpectraIpc } = require('@smartspectra/node-sdk/main');

app.whenReady().then(() => {
    const window = new BrowserWindow({
        width: 1100,
        height: 760,
        webPreferences: {
            preload: require.resolve('@smartspectra/node-sdk/preload'),
            contextIsolation: true,
            sandbox: true,
            nodeIntegration: false,
        },
    });

    window.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
    window.webContents.on('will-navigate', (event) => event.preventDefault());

    bindSmartSpectraIpc(window);
    window.loadURL('http://localhost:5173');
});