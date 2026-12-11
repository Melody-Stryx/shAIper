#![cfg_attr(windows, windows_subsystem = "windows")]

use reqwest::blocking::Client;
use serde::Deserialize;
use sha2::{Digest, Sha256};
use std::{fs, io::{Read, Write}, path::PathBuf, process::Command, time::Duration};

const RELEASE_API: &str = "https://api.github.com/repos/Melody-Stryx/shAIper/releases/tags/latest";
const APP_NAME: &str = "shAIper.exe";

#[derive(Deserialize)]
struct Release { assets: Vec<Asset> }
#[derive(Deserialize)]
struct Asset { name: String, browser_download_url: String }
#[derive(Deserialize)]
struct Manifest { version: String, asset: String, sha256: String }

fn app_dir() -> Result<PathBuf, String> {
    let base = dirs::data_local_dir().ok_or("Windows local app-data directory was not found")?;
    Ok(base.join("shAIper").join("app"))
}

fn is_running() -> bool {
    Command::new("tasklist")
        .args(["/FI", "IMAGENAME eq shAIper.exe", "/NH"])
        .output()
        .map(|o| String::from_utf8_lossy(&o.stdout).to_lowercase().contains("shaiper.exe"))
        .unwrap_or(false)
}

fn run() -> Result<(), String> {
    let client = Client::builder()
        .user_agent("shAIper-bootstrap")
        .timeout(Duration::from_secs(90))
        .build().map_err(|e| e.to_string())?;

    let root = app_dir()?;
    fs::create_dir_all(&root).map_err(|e| e.to_string())?;
    let executable = root.join(APP_NAME);
    let version_file = root.join("version.txt");

    // Never replace an executable while Windows has it open.
    if !is_running() {
        let release: Release = client.get(RELEASE_API).send()
            .map_err(|e| format!("Could not check for shAIper updates: {e}"))?
            .error_for_status().map_err(|e| e.to_string())?
            .json().map_err(|e| e.to_string())?;

        let manifest_asset = release.assets.iter().find(|a| a.name == "latest.json")
            .ok_or("The latest release has no update manifest")?;
        let manifest: Manifest = client.get(&manifest_asset.browser_download_url).send()
            .map_err(|e| e.to_string())?.error_for_status().map_err(|e| e.to_string())?
            .json().map_err(|e| e.to_string())?;

        let installed = fs::read_to_string(&version_file).unwrap_or_default();
        if !executable.exists() || installed.trim() != manifest.version {
            let asset = release.assets.iter().find(|a| a.name == manifest.asset)
                .ok_or("The latest release has no Windows runtime package")?;
            let bytes = client.get(&asset.browser_download_url).send()
                .map_err(|e| e.to_string())?.error_for_status().map_err(|e| e.to_string())?
                .bytes().map_err(|e| e.to_string())?;

            let digest = format!("{:x}", Sha256::digest(&bytes));
            if digest != manifest.sha256.to_lowercase() {
                return Err("The downloaded runtime failed SHA-256 verification.".into());
            }

            let archive_path = root.join("runtime-update.zip");
            fs::write(&archive_path, &bytes).map_err(|e| e.to_string())?;
            let file = fs::File::open(&archive_path).map_err(|e| e.to_string())?;
            let mut archive = zip::ZipArchive::new(file).map_err(|e| e.to_string())?;
            let mut found = false;
            for i in 0..archive.len() {
                let mut entry = archive.by_index(i).map_err(|e| e.to_string())?;
                if entry.name().ends_with(APP_NAME) {
                    let staged = root.join("shAIper.new.exe");
                    let mut output = fs::File::create(&staged).map_err(|e| e.to_string())?;
                    std::io::copy(&mut entry, &mut output).map_err(|e| e.to_string())?;
                    output.flush().map_err(|e| e.to_string())?;
                    found = true;
                    break;
                }
            }
            if !found { return Err("The update package did not contain shAIper.exe".into()); }
            fs::rename(root.join("shAIper.new.exe"), &executable)
                .or_else(|_| {
                    let _ = fs::remove_file(&executable);
                    fs::rename(root.join("shAIper.new.exe"), &executable)
                }).map_err(|e| format!("Could not install the update: {e}"))?;
            fs::write(&version_file, manifest.version).map_err(|e| e.to_string())?;
            let _ = fs::remove_file(archive_path);
        }
    }

    Command::new(&executable).current_dir(&root).spawn()
        .map_err(|e| format!("Could not start shAIper: {e}"))?;
    Ok(())
}

fn main() {
    if let Err(error) = run() {
        #[cfg(windows)]
        {
            use std::ffi::OsStr;
            use std::os::windows::ffi::OsStrExt;
            use std::ptr;
            let message: Vec<u16> = OsStr::new(&error).encode_wide().chain(Some(0)).collect();
            let title: Vec<u16> = OsStr::new("shAIper launcher").encode_wide().chain(Some(0)).collect();
            unsafe { windows_sys::Win32::UI::WindowsAndMessaging::MessageBoxW(ptr::null_mut(), message.as_ptr(), title.as_ptr(), 0x10); }
        }
        #[cfg(not(windows))]
        eprintln!("{error}");
    }
}
