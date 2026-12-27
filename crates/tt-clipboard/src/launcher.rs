//! Launcher entries for the two windows. A Wayland dock has no icon from the window
//! itself: it looks up the `.desktop` file named after the window's app id.

use crate::{editor, picker};

struct Launcher {
    app_id: &'static str,
    name: &'static str,
    comment: &'static str,
    subcommand: &'static str,
    icon: &'static [u8],
}

const LAUNCHERS: [Launcher; 2] = [
    Launcher {
        app_id: picker::APP_ID,
        name: "tt clipboard manager",
        comment: "Search the clipboard history and paste from it",
        subcommand: "pick",
        icon: include_bytes!("../icons/tt-clip.png"),
    },
    Launcher {
        app_id: editor::APP_ID,
        name: "tt screenshot",
        comment: "Capture the screen, mark it up, and copy the result",
        subcommand: "shot",
        icon: include_bytes!("../icons/tt-clip-shot.png"),
    },
];

impl Launcher {
    fn entry(&self, exe: &str) -> String {
        let Launcher { app_id, name, comment, subcommand, .. } = self;
        format!(
            "[Desktop Entry]\n\
             Type=Application\n\
             Name={name}\n\
             Comment={comment}\n\
             Exec=\"{exe}\" {subcommand}\n\
             Icon={app_id}\n\
             Terminal=false\n\
             Categories=Utility;\n\
             StartupWMClass={app_id}\n"
        )
    }
}

/// Install both entries. A failure costs only the icon, so it is logged, not returned.
pub fn ensure_installed() {
    let Ok(exe) = std::env::current_exe() else {
        return;
    };
    for launcher in &LAUNCHERS {
        let Some(paths) = tt_config::host_paths(launcher.app_id) else {
            return;
        };
        let entry = launcher.entry(&exe.to_string_lossy());
        if let Err(e) = paths.install_launcher(&entry, launcher.icon) {
            tracing::warn!(app_id = launcher.app_id, "installing the launcher entry: {e}");
        }
    }
}
