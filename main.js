const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('node:path');
// 安全调用 `update-electron-app`，兼容 CommonJS 和 ESM 默认导出
const _updateElectronApp = require('update-electron-app');
const updateElectronApp = typeof _updateElectronApp === 'function' ? _updateElectronApp : (_updateElectronApp && _updateElectronApp.default) || null;
if (typeof updateElectronApp === 'function') {
    updateElectronApp(); // 自动更新
}

// 开发环境热重载
if (process.env.NODE_ENV === 'development') {
    try {
        require('electron-reload')(__dirname, {
            electron: path.join(__dirname, '..', 'node_modules', '.bin', 'electron'),
            hardResetMethod: 'exit'
        });
    } catch (error) {
        console.log('热重载配置失败:', error.message);
    }
}

const createWindow = () => {
    const win = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            preload: `${__dirname}/preload.js`
        }
    });
    // 开发环境下打开开发者工具
    if (process.env.NODE_ENV === 'development') {
        mainWindow.webContents.openDevTools();
    }
    win.loadFile('index.html');
}

app.whenReady().then(() => {
    createWindow();
    ipcMain.handle('ping', () => 'pong'); //处理渲染进程的异步消息
    app.on('activate', () => { //再没有窗口时重新创建一个窗口（macOS）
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