const { app, BrowserWindow, Menu, ipcMain } = require('electron');
const path = require('path');

function createWindow() {
    Menu.setApplicationMenu(null); // Removes the default menu bar completely

    const win = new BrowserWindow({
        width: 800,
        height: 980,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false,
            autoplayPolicy: 'no-user-gesture-required'
        },
        resizable: false,
        autoHideMenuBar: true,
        frame: false,
        icon: path.join(__dirname, '../assets/images/icon.png'),
        backgroundColor: '#111111',
        title: 'Retro Pixel Snake'
    });

    win.loadFile(path.join(__dirname, 'index.html'));

    ipcMain.on('window-minimize', () => {
        if (!win.isMinimized()) win.minimize();
    });
    ipcMain.on('window-close', () => {
        win.close();
    });
}

app.whenReady().then(() => {
    createWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});
