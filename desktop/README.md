# Desktop edition

Windows desktop shell for the existing diary pages. It intentionally loads the published GitHub Pages editions rather than maintaining a second copy of the diary code.

## Behavior
- Starts with a small edition selector for the personal and shared diaries.
- Loads the current published diary over HTTPS.
- Diary content changes published to GitHub Pages become available without reinstalling the desktop app.
- Electron application updates are distributed through GitHub Releases and checked automatically on launch and every four hours.
- Downloaded app updates are installed after the user confirms a restart.
- The two editions use their existing, separate localStorage keys.

## Important data note
The desktop app has its own Chromium profile, separate from Chrome/Yandex/Edge. Existing browser entries do not automatically appear in the desktop app. Use the diary's built-in JSON backup/export in the browser, then open the corresponding diary in the desktop app and use its import/restore control. Keep the backup file in a safe place. Uninstalling the app does not intentionally delete its app data.

## Build and release
- Install dependencies: `npm install`
- Run locally: `npm start`
- Build Windows installer: `npm run build:win`
- Publish a release: push a tag such as `v1.0.1`; the GitHub Actions workflow builds the x64 NSIS installer and publishes the release assets.

The Windows installer is not code-signed in this initial setup. Windows SmartScreen may show an unknown-publisher warning. A code-signing certificate can be added later.
