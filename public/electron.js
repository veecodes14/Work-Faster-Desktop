const { app, BrowserWindow } = require("electron");
const { ipcMain } = require("electron");
const url = require("url");
const path = require("path");
const { create } = require("domain");

function createMainWindow() {
  const mainWindow = new BrowserWindow({
    name: "Work Faster",
    width: 400,
    height: 400,
    resizable: false,
    frame: false,
    titleBarStyle: "hidden",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"), //path to preload script
      contextIsolation: true, //keeps context isolated for security
      nodeIntegration: false, // disables Node.js in renderer (security best practice)
    },
  });

  const startUrl = url.format({
    pathname: path.join(__dirname, "../build/index.html"),
    protocol: "file:",
    slashes: true,
  });

  //three dots
  mainWindow.setWindowButtonVisibility(false);

  //menubar
  mainWindow.setMenuBarVisibility(false);

  //load app in electron window
  mainWindow.loadURL(startUrl);

  //listen for close app
  ipcMain.on("close-app", () => {
    app.quit();
  });
}

app.whenReady().then(createMainWindow);
