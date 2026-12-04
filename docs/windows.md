# Windows x64 preview

## Español

Esta compilación está destinada a Windows 10/11 de 64 bits (Intel/AMD con AVX2).
Ejecuta `Kuali_0.1.19_x64-setup.exe` e instala Kuali para tu usuario.
El instalador descarga WebView2 si no está disponible; requiere conexión a
Internet en ese caso. Abre Kuali desde el menú Inicio y elige un modelo de voz.
Los modelos se descargan por separado, no vienen dentro del instalador.

Instala también la extensión Kuali desde Chrome Web Store. La misma extensión
sirve en macOS y Windows: con la app abierta, inicia una reunión compatible y
pulsa grabar explícitamente. La conexión con la app usa solo el equipo local.

- Whisper y GigaAM funcionan en CPU en esta compilación. Metal es exclusivo de
  macOS; no se incluye aceleración CUDA en este primer paquete.
- Los datos y ajustes usan las carpetas de aplicación de tu usuario. Puedes
  abrirlas desde Kuali; los modelos se guardan por defecto en `%USERPROFILE%\.kuali`
  y su ubicación se puede cambiar desde los ajustes.
- Para resúmenes y preguntas, configura un proveedor por API, incluido un
  servidor local compatible. Los proveedores Claude Code/Codex/Gemini CLI se
  mantienen bloqueados hasta implementar aislamiento de procesos en Windows.
- El artefacto de CI es una versión preliminar sin firma Authenticode. Windows
  puede mostrar un aviso de editor desconocido. Comprueba la procedencia y el
  SHA-256 adjunto antes de instalarlo.
- Las actualizaciones automáticas de Windows todavía no están publicadas en el
  canal estable. Esta versión preliminar se actualiza instalando un nuevo paquete.

## English

This preview targets 64-bit Windows 10/11 (Intel/AMD with AVX2). Run the `*-setup.exe`
installer, install for the current user, then open Kuali from the Start menu.
WebView2 is downloaded if missing. Voice models are downloaded separately.
Install the same Kuali Chrome Web Store extension used on macOS, keep the app
open and explicitly start recording in a supported meeting.

Whisper and GigaAM use the CPU in this build; CUDA is not enabled. App data and
settings live in the user's application directories. Models default to
`%USERPROFILE%\.kuali` and can be moved from settings. LLM API providers (including
local compatible servers) are supported. CLI providers remain blocked because
Windows process confinement has not been implemented.

CI installers are unsigned previews, not stable releases. Verify the attached
SHA-256 and source before installation. Windows may report an unknown publisher.
The stable updater channel does not yet carry Windows builds; install a newer
preview manually when available.

## Build and validation

Install Visual Studio 2022 C++ Build Tools and the Windows SDK, Rust 1.89+ with
`x86_64-pc-windows-msvc`, LLVM/libclang, CMake, Ninja, Node 22 and the Tauri CLI.
Use a Developer PowerShell with the x64 MSVC environment initialized:

```powershell
$env:CMAKE_GENERATOR = 'Ninja'
$env:GGML_NATIVE = 'OFF'
$env:GGML_AVX2 = 'ON'
$env:CMAKE_MSVC_RUNTIME_LIBRARY = 'MultiThreaded'
$env:CMAKE_POLICY_DEFAULT_CMP0091 = 'NEW'
cargo test --workspace --locked --target x86_64-pc-windows-msvc
cargo tauri build --target x86_64-pc-windows-msvc --bundles nsis --config src-tauri/tauri.ci.conf.json
```

The Windows target configuration selects the static CRT to match Sherpa's MT
libraries. Tauri automatically merges `src-tauri/tauri.windows.conf.json`; the
CI overlay disables updater signing for preview packages only.

The Windows workflow runs native Clippy and workspace tests, creates the NSIS
installer, installs it in a temporary directory and checks the installed app's
WebSocket health endpoint without recording a meeting. It uploads the installer
and checksum as the `kuali-windows-x64` artifact. A successful smoke check does
not replace live Discord/browser microphone and speaker tests on a user's PC.
