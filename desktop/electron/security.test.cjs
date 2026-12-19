const assert = require('node:assert/strict');
const { EventEmitter } = require('node:events');
const test = require('node:test');
const {
  configureSessionPermissions,
  configureWindowSecurity,
  createNavigationPolicy,
} = require('./security.cjs');

test('development navigation allows only the local app origin and root page', () => {
  const isAllowed = createNavigationPolicy(
    'http://127.0.0.1:5173/',
    'file:///blackout/dist/index.html',
  );

  assert.equal(isAllowed('http://127.0.0.1:5173/'), true);
  assert.equal(isAllowed('http://127.0.0.1:5173/other'), false);
  assert.equal(isAllowed('http://localhost:5173/'), false);
  assert.equal(isAllowed('https://example.com/'), false);
  assert.equal(isAllowed('not a URL'), false);
});

test('development renderer URL must use the loopback origin', () => {
  for (const rendererURL of [
    'https://127.0.0.1:5173/',
    'http://localhost:5173/',
    'http://127.0.0.1/',
    'http://user@127.0.0.1:5173/',
    'http://127.0.0.1:5173/other',
    'http://127.0.0.1:5173/?unexpected=1',
    'http://127.0.0.1:5173/#unexpected',
  ]) {
    assert.throws(() => createNavigationPolicy(rendererURL, ''), {
      message: 'The development renderer URL is not allowed.',
    });
  }
});

test('production navigation allows only the built renderer file', () => {
  const productionEntry = 'file:///blackout/dist/index.html';
  const isAllowed = createNavigationPolicy(undefined, productionEntry);

  assert.equal(isAllowed(productionEntry), true);
  assert.equal(isAllowed('file:///other/index.html'), false);
  assert.equal(isAllowed('https://example.com/'), false);
});

test('untrusted navigation and new windows are denied', () => {
  const webContents = new EventEmitter();
  let windowOpenHandler;
  webContents.setWindowOpenHandler = (handler) => {
    windowOpenHandler = handler;
  };

  configureWindowSecurity(webContents, (destination) => destination === 'http://127.0.0.1:5173/');

  assert.deepEqual(windowOpenHandler(), { action: 'deny' });

  for (const eventName of ['will-navigate', 'will-redirect']) {
    let prevented = false;
    webContents.emit(eventName, {
      preventDefault() {
        prevented = true;
      },
    }, 'https://example.com/');
    assert.equal(prevented, true, `${eventName} should block an external destination`);

    prevented = false;
    webContents.emit(eventName, {
      preventDefault() {
        prevented = true;
      },
    }, 'http://127.0.0.1:5173/');
    assert.equal(prevented, false, `${eventName} should allow the trusted app destination`);
  }
});

test('session permission checks and requests are denied', () => {
  let permissionCheckHandler;
  let permissionRequestHandler;
  const appSession = {
    setPermissionCheckHandler(handler) {
      permissionCheckHandler = handler;
    },
    setPermissionRequestHandler(handler) {
      permissionRequestHandler = handler;
    },
  };

  configureSessionPermissions(appSession);

  assert.equal(permissionCheckHandler(), false);

  let granted;
  permissionRequestHandler({}, 'notifications', (isGranted) => {
    granted = isGranted;
  });
  assert.equal(granted, false);
});
