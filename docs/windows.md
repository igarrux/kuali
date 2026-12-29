# Kuali for Windows x64 · Microsoft Store

## Español

La edición de Windows se distribuirá exclusivamente por Microsoft Store.
La tienda gestionará la instalación y las actualizaciones. Requiere Windows 10
versión 2004 o posterior, o Windows 11, un procesador x64 con AVX2 y WebView2.
Abre Kuali desde Inicio y descarga un modelo de voz. Los modelos se descargan
por separado.

Instala también la extensión Kuali desde Chrome Web Store. La misma extensión
sirve en macOS y Windows: con la app abierta, inicia una reunión compatible y
pulsa grabar explícitamente. La conexión con la app usa solo el equipo local.

- Whisper usa la GPU por defecto con Vulkan en equipos compatibles con
  controladores NVIDIA, AMD o Intel. El instalador incluye el cargador de Vulkan.
  Si no hay GPU compatible o falla la carga del modelo en GPU, usa la CPU.
  Para forzar la CPU, establece `gpu` en `false` en la sección `whisper` de la
  configuración. GigaAM sigue en CPU.
- Los datos y ajustes usan las carpetas de aplicación de tu usuario. Puedes
  abrirlas desde Kuali; los modelos se guardan por defecto en `%USERPROFILE%\.kuali`
  y su ubicación se puede cambiar desde los ajustes.
- Para resúmenes y preguntas, configura un proveedor por API, incluido un
  servidor local compatible. Los proveedores Claude Code/Codex/Gemini CLI se
  mantienen bloqueados hasta implementar aislamiento de procesos en Windows.

## English

The Windows edition will be distributed and updated exclusively through
Microsoft Store. It requires Windows 10 version 2004 or later or Windows 11,
an x64 processor with AVX2 and WebView2. Open Kuali from Start and download
a speech model. Install the Kuali Chrome Web Store extension for browser
meetings, keep the desktop app open and start recording explicitly.

Whisper defaults to Vulkan on supported NVIDIA, AMD or Intel drivers. The
installer includes the Vulkan loader. Whisper falls back to CPU if there is
no supported device or GPU model loading fails. Set `whisper.gpu` to `false`
to force CPU. GigaAM still runs on CPU.

App data and settings live in the user's application directories. Models default to
`%USERPROFILE%\.kuali` and can be moved from settings. LLM API providers (including
local compatible servers) are supported. CLI providers remain blocked because
Windows process confinement has not been implemented.

## Build and validation

Install Visual Studio 2022 C++ Build Tools and the Windows SDK, Rust 1.89+ with
`x86_64-pc-windows-msvc`, LLVM/libclang, CMake, Ninja, and Node 22.
Install the x64 Vulkan SDK (CI uses 1.4.370.0). Start a fresh x64 Developer
PowerShell with `VULKAN_SDK` set and the SDK's Bin directory on PATH.
Stage the redistributable loader and license before building:

```powershell
./tools/setup-vulkan.ps1
# MSVC needs a short path for the nested Vulkan shader generator build.
$env:CARGO_TARGET_DIR = 'C:/kt'
$env:CMAKE_GENERATOR = 'Ninja'
$env:GGML_NATIVE = 'OFF'
$env:GGML_AVX2 = 'ON'
$env:CMAKE_MSVC_RUNTIME_LIBRARY = 'MultiThreaded'
$env:CMAKE_POLICY_DEFAULT_CMP0091 = 'NEW'
cargo test --workspace --locked --target x86_64-pc-windows-msvc
cargo build --release --locked --target x86_64-pc-windows-msvc -p kuali-app --features tauri/custom-protocol
./tools/package-msix.ps1 -Exe "$env:CARGO_TARGET_DIR/x86_64-pc-windows-msvc/release/kuali.exe" -Output "$env:CARGO_TARGET_DIR/msix"
```

Run the packaging check with Kuali closed. The Windows SDK validates the
manifest and unpacks the MSIX. The script checks the bundled resources,
Vulkan linkage and the extracted application's local WebSocket endpoint.
It does not test installation under a Store identity or exercise a real GPU.

## Microsoft Store submission

1. Register at [Microsoft Store developer](https://storedeveloper.microsoft.com/)
   and reserve **Kuali** as an MSIX app. Copy the values from Partner Center
   under Product management → Product identity. Keep the Store product ID
   separate from the package identity.
2. Set these repository Actions variables for a Store build, or environment
   variables for local packaging. Copy punctuation and capitalization exactly.

   | Variable | Partner Center |
   | --- | --- |
   | `MSIX_IDENTITY` | Package/Identity/Name |
   | `MSIX_PUBLISHER` | Package/Identity/Publisher including `CN=` |
   | `MSIX_PUBLISHER_DISPLAY_NAME` | Package/Properties/PublisherDisplayName |

3. Once the Windows workflow is on the default branch, run **Windows** with
   the **store** input selected. Locally set `$env:MSIX_REQUIRE_IDENTITY = 'true'`
   before packaging. The package version is the desktop version with one
   added to its major component and a final zero reserved for the Store.
   The default CI artifact uses `Kuali.BuildTest` and is only for validation.
4. Upload the unsigned MSIX from `kuali-msix-x64-store` through Partner Center.
   Microsoft signs the certified package. Use the [listing draft](microsoft-store.md)
   and real Windows screenshots. Verify the packaged app on a test device,
   including model downloads, loopback, GPU and CPU transcription, and updates.
5. Once the product page is public, follow [the website instructions](../WEBSITE.md)
   to enable the direct Microsoft Store links. Never host the CI artifact as
   an installer.
