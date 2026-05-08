const { app, BrowserWindow, globalShortcut, nativeTheme } = require('electron');

let mainWindow;

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        icon: __dirname + '/../icone.icns',
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true
        }
    });

    mainWindow.loadURL('https://music.youtube.com/');

    // Open devtools if needed
    // mainWindow.webContents.openDevTools();
}

function registerMediaKeys() {
    globalShortcut.register('MediaPlayPause', () => {
        mainWindow.webContents.executeJavaScript(`document.querySelector('#play-pause-button').click()`);
    });

    globalShortcut.register('MediaNextTrack', () => {
        mainWindow.webContents.executeJavaScript(`document.querySelector('.next-button').click()`);
    });

    globalShortcut.register('MediaPreviousTrack', () => {
        mainWindow.webContents.executeJavaScript(`document.querySelector('.previous-button').click()`);
    });
}

app.whenReady().then(() => {
    nativeTheme.themeSource = 'dark';
    createWindow();
    registerMediaKeys();
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('will-quit', () => {
    globalShortcut.unregisterAll();
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});
