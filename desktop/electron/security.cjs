// This file defines the navigation and permission policies for the trusted window.
// getDevelopmentOrigin validates the local URL used by the Vite development renderer.
function getDevelopmentOrigin(value) {
  if (!value) {
    return undefined;
  }

  const parsedURL = new URL(value);
  if (
    parsedURL.protocol !== 'http:' ||
    parsedURL.hostname !== '127.0.0.1' ||
    !parsedURL.port ||
    parsedURL.pathname !== '/' ||
    parsedURL.search ||
    parsedURL.hash ||
    parsedURL.username ||
    parsedURL.password
  ) {
    throw new Error('The development renderer URL is not allowed.');
  }

  return parsedURL.origin;
}

// createNavigationPolicy allows only the development app root or built renderer file.
function createNavigationPolicy(rendererURL, productionEntryURL) {
  const developmentOrigin = getDevelopmentOrigin(rendererURL);

  if (!developmentOrigin) {
    // Restrict packaged navigation to the exact built renderer file.
    return (destination) => destination === productionEntryURL;
  }

  // Restrict development navigation to the configured loopback origin and root page.
  return (destination) => {
    try {
      const parsedURL = new URL(destination);
      return parsedURL.origin === developmentOrigin && parsedURL.pathname === '/';
    } catch {
      return false;
    }
  };
}

// configureWindowSecurity blocks popups and untrusted navigations and redirects.
function configureWindowSecurity(webContents, isAllowedNavigation) {
  // Prevent the renderer from creating another window.
  webContents.setWindowOpenHandler(() => ({ action: 'deny' }));

  // Cancel a navigation or redirect when its destination is outside the app allowlist.
  const rejectUntrustedNavigation = (event, destination) => {
    if (!isAllowedNavigation(destination)) {
      event.preventDefault();
    }
  };

  webContents.on('will-navigate', rejectUntrustedNavigation);
  webContents.on('will-redirect', rejectUntrustedNavigation);
}

// configureSessionPermissions denies web permission checks and permission prompts.
function configureSessionPermissions(appSession) {
  // Reject permission checks before a prompt can be requested.
  appSession.setPermissionCheckHandler(() => false);
  // Reject any permission prompt requested by the renderer.
  appSession.setPermissionRequestHandler((_webContents, _permission, callback) => {
    callback(false);
  });
}

module.exports = {
  configureSessionPermissions,
  configureWindowSecurity,
  createNavigationPolicy,
};
