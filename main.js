const {app,BrowserWindow,ipcMain} = require('electron');
const path = require('node:path');
const createWindow = () => {
    const win = new BrowserWindow({
        width:800,
        height:600,
        webPreferences:{
            preload: `${__dirname}/preload.js`
        }
    });
    win.webContents.openDevTools();
    win.loadFile('index.html');
}

app.whenReady().then(() => {
    createWindow();
    ipcMain.handle('ping',()=> 'pong'); //处理渲染进程的异步消息
    app.on('activate',()=>{ //再没有窗口时重新创建一个窗口（macOS）
        if(BrowserWindow.getAllWindows().length === 0){
            createWindow();
        }
    });
}) ;

app.on('window-all-closed',()=>{
    if(process.platform !== 'darwin'){
        app.quit();
    }
});