// This file starts Vite and Electron together for local desktop development.
import { spawn } from 'node:child_process';
import { resolve } from 'node:path';
import { createServer } from 'vite';

const appRoot = resolve(import.meta.dirname, '..');
const viteServer = await createServer({
  configFile: resolve(appRoot, 'vite.config.ts'),
});

let electronProcess;
let isStopping = false;

// stop closes the renderer server and terminates Electron during shutdown or failure.
async function stop(exitCode) {
  if (isStopping) {
    return;
  }

  isStopping = true;
  electronProcess?.kill();
  await viteServer.close();
  process.exitCode = exitCode;
}

try {
  await viteServer.listen();

  const address = viteServer.httpServer.address();
  if (!address || typeof address === 'string') {
    throw new Error('The desktop development server did not start on a TCP port.');
  }

  const rendererURL = `http://127.0.0.1:${address.port}/`;
  const electronCLI = resolve(appRoot, 'node_modules/electron/cli.js');
  // Launch Electron with the local-only Vite renderer URL.
  electronProcess = spawn(process.execPath, [electronCLI, '.'], {
    cwd: appRoot,
    env: {
      ...process.env,
      BLACKOUT_RENDERER_URL: rendererURL,
    },
    stdio: 'inherit',
  });

  // Shut down Vite when Electron cannot start.
  electronProcess.once('error', (error) => {
    console.error('Failed to start Electron.', error);
    void stop(1);
  });
  // Close the development server after the Electron process exits.
  electronProcess.once('exit', (code, signal) => {
    void stop(code ?? (signal ? 1 : 0));
  });
} catch (error) {
  console.error('Failed to start the desktop development environment.', error);
  await stop(1);
}

// Stop both processes when the developer interrupts the command.
process.once('SIGINT', () => void stop(0));
// Stop both processes when the shell requests termination.
process.once('SIGTERM', () => void stop(0));
