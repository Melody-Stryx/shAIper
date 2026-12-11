# shAIper Desktop

## One-file launcher

Download and run **shAIper-launcher.exe** from the repository's [latest release](https://github.com/Melody-Stryx/shAIper/releases/tag/latest). The launcher is the only file users need to keep or click.

On first launch it downloads the current Windows runtime into `%LOCALAPPDATA%/shAIper/app`, verifies the SHA-256 hash published with the release, and starts shAIper. On later launches it checks the public latest-release manifest and replaces the local runtime when a newer build is available. If shAIper is already running, the launcher leaves that session untouched and starts it normally; the update is applied the next time the app is closed and the launcher is run.

No GitHub account, access token, signing key, repository secret, installer wizard, or manual update is required. GitHub Actions builds and publishes the rolling release automatically on pushes to `main`.

## Runtime and data

The desktop shell uses Tauri 2 and opens the existing React application in a native Windows window. It does not launch a browser.

The runtime executable is stored separately from user data. User profiles and browser-local app data are kept in the Windows WebView2 application data directory and are not overwritten by runtime updates.

Images and profile data remain local; no image upload endpoint is configured.

## Development

Requirements: Node.js 20+, Rust stable, and the Windows C++ build tools required by Tauri.

```powershell
npm install
npm run desktop:dev
npm run desktop:build
cargo build --release --manifest-path launcher/Cargo.toml
```
