use std::{fs, path::Path};

fn main() {
    // Tauri's Windows resource compiler expects an ICO file even when
    // bundling is disabled. Generate a small built-in icon so clean CI
    // checkouts can compile without a separately committed binary asset.
    let icon_dir = Path::new("icons");
    fs::create_dir_all(icon_dir).expect("create Tauri icon directory");
    let icon_path = icon_dir.join("icon.ico");
    if !icon_path.exists() {
        fs::write(&icon_path, minimal_icon()).expect("write generated Windows icon");
    }

    tauri_build::build()
}

fn minimal_icon() -> Vec<u8> {
    const WIDTH: usize = 32;
    const HEIGHT: usize = 32;
    const XOR_SIZE: usize = WIDTH * HEIGHT * 4;
    const MASK_ROW: usize = ((WIDTH + 31) / 32) * 4;
    const MASK_SIZE: usize = MASK_ROW * HEIGHT;
    const DIB_SIZE: usize = 40 + XOR_SIZE + MASK_SIZE;
    const IMAGE_OFFSET: usize = 6 + 16;

    let mut bytes = Vec::with_capacity(IMAGE_OFFSET + DIB_SIZE);

    // ICONDIR
    bytes.extend_from_slice(&0u16.to_le_bytes());
    bytes.extend_from_slice(&1u16.to_le_bytes());
    bytes.extend_from_slice(&1u16.to_le_bytes());

    // ICONDIRENTRY
    bytes.extend_from_slice(&[WIDTH as u8, HEIGHT as u8, 0, 0]);
    bytes.extend_from_slice(&1u16.to_le_bytes());
    bytes.extend_from_slice(&32u16.to_le_bytes());
    bytes.extend_from_slice(&(DIB_SIZE as u32).to_le_bytes());
    bytes.extend_from_slice(&(IMAGE_OFFSET as u32).to_le_bytes());

    // BITMAPINFOHEADER. ICO DIB height includes both XOR and AND masks.
    bytes.extend_from_slice(&40u32.to_le_bytes());
    bytes.extend_from_slice(&(WIDTH as i32).to_le_bytes());
    bytes.extend_from_slice(&((HEIGHT * 2) as i32).to_le_bytes());
    bytes.extend_from_slice(&1u16.to_le_bytes());
    bytes.extend_from_slice(&32u16.to_le_bytes());
    bytes.extend_from_slice(&0u32.to_le_bytes());
    bytes.extend_from_slice(&(XOR_SIZE as u32).to_le_bytes());
    bytes.extend_from_slice(&2835i32.to_le_bytes());
    bytes.extend_from_slice(&2835i32.to_le_bytes());
    bytes.extend_from_slice(&0u32.to_le_bytes());
    bytes.extend_from_slice(&0u32.to_le_bytes());

    // Opaque violet-blue tile with a light centre mark.
    for y in (0..HEIGHT).rev() {
        for x in 0..WIDTH {
            let mark = (x >= 9 && x <= 22 && y >= 9 && y <= 22)
                && (x == 9 || x == 22 || y == 9 || y == 22);
            let (b, g, r) = if mark { (235, 220, 255) } else { (150, 75, 55) };
            bytes.extend_from_slice(&[b, g, r, 255]);
        }
    }

    // Fully opaque pixels: a zeroed AND mask.
    bytes.resize(IMAGE_OFFSET + DIB_SIZE, 0);
    bytes
}
