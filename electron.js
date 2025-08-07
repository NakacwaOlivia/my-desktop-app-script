const { app, ipcMain, BrowserWindow } = require('electron');
const path = require('path');
const { exec } = require('child_process');
const util = require('util');
const execPromise = util.promisify(exec);

function createWindow() {
  const preloadPath = path.join(__dirname, '..', 'preload.js'); // Adjusted path
  console.log('Loading preload script from:', preloadPath);
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: preloadPath,
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

ipcMain.handle('install', async () => {
  const platform = process.platform;
  const status = [];

  try {
    if (platform === 'win32') {
      status.push('Detected Windows. Launching PowerShell script...');
      const psScriptPath = path.join(__dirname, 'scripts', 'install.ps1');
      const { stdout, stderr } = await execPromise(`powershell -ExecutionPolicy Bypass -File "${psScriptPath}"`);
      status.push(stdout);
      if (stderr) status.push(`stderr: ${stderr}`);
    } else {
      status.push('Detected Unix-based OS. Running shell logic...');

      // Same logic as before: check for ollama, install it, start server, pull model
      // (Your previous shell logic fits here — I can wrap it if you want)
    }

    return status.join('\n');
  } catch (err) {
    console.error('Install error:', err.message);
    if (err.stderr) console.error('stderr:', err.stderr.toString());
    return `❌ Installation failed:\n${err.message}`;
  }
})};

app.whenReady().then(createWindow);