# shAIper Desktop

## Runtime

The desktop shell uses Tauri 2 and opens the existing React application in a native Windows window. It does not launch a browser.

The frontend remains local-first: reference images, avatar images and shape profiles stay in the app's local webview storage/session. No image upload endpoint is configured.

## Startup update flow

1. shAIper opens its desktop window.
2. It checks the public GitHub Releases updater manifest.
3. Tauri verifies an available installer with the embedded Minisign public key.
4. A valid update is downloaded and installed.
5. The app relaunches into the new version.

A failed or unavailable update check does not prevent the current app from opening.

## One-time release signing setup

The public key is embedded in `src-tauri/tauri.conf.json`. The matching private key must remain secret and is never committed.

Add this GitHub Actions repository secret:

- `TAURI_SIGNING_PRIVATE_KEY`: the complete contents of the private key file supplied separately.

The current key is unencrypted, so `TAURI_SIGNING_PRIVATE_KEY_PASSWORD` is intentionally blank and does not need to be added.

GitHub path: repository **Settings → Secrets and variables → Actions → New repository secret**.

Once those secrets exist, pushing a tag such as `v0.1.1` runs the Windows release workflow. It builds the NSIS installer, signs the updater artifact, creates the GitHub Release, and uploads `latest.json`.

Do not rotate or lose the private key after publishing the first version. Existing installations trust the public key already embedded in their executable.

## Local development

Requirements: Node.js 20+, Rust stable, and the Windows C++ build tools required by Tauri.

```powershell
npm install
npm run desktop:dev
npm run desktop:build
```

The installer is generated under `src-tauri/target/release/bundle/nsis/`.
