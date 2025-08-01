const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const axios = require("axios");
const { spawn, exec } = require("child_process");
const isDev = require("electron-is-dev");

const remote = require("@electron/remote/main");
remote.initialize();

let mainWindow;
let pythonProcess;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    frame: true,
    icon: path.join(__dirname, "public", "favicon.ico"),
    webPreferences: {
      preload: path.join(__dirname, "public", "preload.js"), // React와의 통신을 위한 Preload 스크립트
      nodeIntegration: true,
      // devTools: false,
    },
  });
  // mainWindow.setMenuBarVisibility(false);
  mainWindow.loadURL(
    isDev
      ? "http://localhost:3000"
      : `file://${path.join(__dirname, "../build/index.html")}`
  );
  // mainWindow.maximize();
  remote.enable(mainWindow.webContents);
  mainWindow.webContents.openDevTools();
}

// Python 서버 실행 함수
function startPythonServer() {
  let pythonFilePath;

  if (isDev) {
    // 개발 환경에서는 server.py 실행
    pythonFilePath = path.join(__dirname, "./server.py");
    pythonProcess = spawn("C:/Users/human/anaconda3/python", [pythonFilePath]);
  } else {
    // 배포 환경에서는 server.exe 실행
    const pythonFilePath = path.join(
      app.getPath("userData"),
      "backend/server/server.exe"
    );

    pythonProcess = spawn(pythonFilePath);
  }
  // Python 서버에서 출력되는 로그 처리
  pythonProcess.stdout.on("data", (data) => {
    console.log(`Python: ${data}`);
  });

  pythonProcess.stderr.on("data", (data) => {
    console.error(`Python Error: ${data}`);
  });

  pythonProcess.on("close", (code) => {
    console.log(`Python server exited with code ${code}`);
  });

  pythonProcess.on("error", (err) => {
    console.error("Failed to start Python server:", err);
  });
}

app.whenReady().then(() => {
  startPythonServer(); // Python 서버 실행
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    if (pythonProcess) {
      pythonProcess.kill(); // Electron 종료 시 Python 서버도 종료
    }
    app.quit();
  }
});
