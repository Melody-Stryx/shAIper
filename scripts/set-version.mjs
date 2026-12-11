import fs from "node:fs";

const supplied = process.argv[2] ?? process.env.GITHUB_REF_NAME ?? "";
const version = supplied.replace(/^v/, "");

if (!/^\\d+\\.\\d+\\.\\d+(?:-[0-9A-Za-z.-]+)?(?:\\+[0-9A-Za-z.-]+)?$/.test(version)) {
  throw new Error(`Invalid release tag "${supplied}". Expected vMAJOR.MINOR.PATCH.`);
}

const packagePath = new URL("../package.json", import.meta.url);
const tauriPath = new URL("../src-tauri/tauri.conf.json", import.meta.url);
const packageJson = JSON.parse(fs.readFileSync(packagePath, "utf8"));
const tauriConfig = JSON.parse(fs.readFileSync(tauriPath, "utf8"));

packageJson.version = version;
tauriConfig.version = version;

fs.writeFileSync(packagePath, `${JSON.stringify(packageJson, null, 2)}\\n`);
fs.writeFileSync(tauriPath, `${JSON.stringify(tauriConfig, null, 2)}\\n`);
console.log(`Prepared shAIper ${version}`);
