// This file owns the Electron window lifecycle and trusted renderer setup.
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { app, BrowserWindow, session } = require('electron');
const {
  configureSessionPermissions,
  configureWindowSecurity,
  createNavigationPolicy,
} = require('./security.cjs');

const rendererURL = process.env.BLACKOUT_RENDERER_URL;
const productionEntry = path.resolve(__dirname, '../dist/index.html');
const productionEntryURL = pathToFileURL(productionEntry).href;
const isAllowedNavigation = createNavigationPolicy(rendererURL, productionEntryURL);

// createMainWindow opens the trusted application renderer with restricted privileges.
function createMainWindow() {
  const window = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 640,
    minHeight: 480,
    icon: path.resolve(__dirname, '../logo.png'),
    show: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
    },
  });

  configureWindowSecurity(window.webContents, isAllowedNavigation);
  // Show the window only after the renderer has finished loading.
  window.once('ready-to-show', () => window.show());

  if (rendererURL) {
    // Stop the app if the local development renderer cannot load.
    void window.loadURL(rendererURL).catch((error) => {
      console.error('Failed to load the desktop development renderer.', error);
      app.exit(1);
    });
    return;
  }

  // Stop the app if the built renderer cannot load.
  void window.loadFile(productionEntry).catch((error) => {
    console.error('Failed to load the built desktop renderer.', error);
    app.exit(1);
  });
}

app.whenReady()
  // Apply default-session restrictions before opening the renderer.
  .then(() => {
    configureSessionPermissions(session.defaultSession);
    createMainWindow();
  })
  // Exit safely if Electron initialization fails.
  .catch((error) => {
    console.error('Failed to start the Blackout desktop application.', error);
    app.exit(1);
  });

// Quit the desktop process when its last window closes.
app.on('window-all-closed', () => app.quit());
