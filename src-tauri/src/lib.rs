// use serde_json::Value;
// use std::fs::File;
// use std::io::Read;
// use std::error::Error;
// use regex::Regex;
// use tauri::{path::BaseDirectory, Manager, LogicalSize};

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_sql::Builder::default().build())
        .setup(|app| {
            if cfg!(debug_assertions) {
                app.handle().plugin(
                    tauri_plugin_log::Builder::default()
                        .level(log::LevelFilter::Info)
                        .build(),
                )?;
            }
            // let path = app.path().resolve("style.json", BaseDirectory::AppConfig)?;
            // let size = get_size_from_json(path.to_str().unwrap())?;
            // println!("{:?}", size);
            // let window = app.get_webview_window("main").unwrap();
            // window.set_size(LogicalSize::new(size[0], size[1]))?;
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

// fn get_size_from_json(path: &str) -> Result<[f64; 2], Box<dyn Error>> {
//     let mut file = File::open(path)?;
//     let mut contents = String::new();
//     file.read_to_string(&mut contents)?;
//     let json_data: Value = serde_json::from_str(&contents)?;
//     let size = [
//         json_data["AppWidth"].as_str(),
//         json_data["AppHeight"].as_str(),
//     ];
//     match size {
//         [Some(w), Some(h)] => Ok([
//             extract_number(w).unwrap(),
//             extract_number(h).unwrap(),
//         ]),
//         _ => Err("Invalid size in JSON".into()),
//     }
// }

// fn extract_number(s: &str) -> Option<f64> {
//     let re = Regex::new(r"(\d+(\.\d+)?)").unwrap();
//     re.captures(s)?
//        .get(1)?
//        .as_str()
//        .parse::<f64>()
//        .ok()
// }
