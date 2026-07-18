// Prevents additional console window on Windows in release mode
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod lockfile;
mod riot_api;
mod watcher;

use tauri::Manager;

#[tauri::command]
fn get_version() -> String {
    env!("CARGO_PKG_VERSION").to_string()
}

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .setup(|app| {
            let app_handle = app.handle().clone();

            // Spawn del watcher en un task de Tokio independiente
            // No bloquea el hilo principal de la UI
            tauri::async_runtime::spawn(async move {
                watcher::start_watcher_loop(app_handle).await;
            });

            // En debug: abrir DevTools automáticamente
            #[cfg(debug_assertions)]
            {
                if let Some(window) = app.get_webview_window("main") {
                    window.open_devtools();
                }
            }

            Ok(())
        })
        .invoke_handler(tauri::generate_handler![get_version])
        .run(tauri::generate_context!())
        .expect("Error iniciando Carnalito");
}
