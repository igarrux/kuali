# Kuali · Microsoft Store listing draft

## English

**Short description**

Transcribe Discord and Google Meet on your computer. Search meeting notes by speaker and keep track of decisions and tasks.

**Description**

Kuali creates searchable transcripts on your PC. It identifies speakers using participant information from the call. The meeting library stays on your device. You can also import audio files you already have.

Download a speech model on first use. For Discord, connect a bot with permission to join your voice channel. For Google Meet, install the Kuali Chrome extension and start capture from the extension. Obtain participants’ consent before transcribing.

Whisper uses Vulkan on compatible graphics hardware and can run on the CPU. Optional summaries and questions use a provider you configure, which may charge separately. You can also use a compatible local server.

Requires an x64 processor with AVX2 and Microsoft Edge WebView2. Internet access is required to download models and join online meetings.

## Español

**Descripción breve**

Transcribe Discord y Google Meet en tu equipo. Busca notas por participante y consulta las decisiones y tareas de cada reunión.

**Descripción**

Kuali genera transcripciones en tu PC e identifica a cada persona con los datos de la llamada. Tu biblioteca se guarda en el equipo. También puedes importar archivos de audio.

Descarga un modelo de voz al iniciar. Para Discord, conecta un bot con permiso para entrar al canal de voz. Para Google Meet, instala la extensión de Kuali para Chrome e inicia la captura desde la extensión. Pide permiso a los participantes antes de transcribir.

Whisper usa Vulkan en gráficas compatibles y también funciona con CPU. Para resúmenes y preguntas puedes configurar un servidor local compatible o un proveedor externo que podría cobrar por su uso.

Requiere un procesador x64 con AVX2 y Microsoft Edge WebView2. Necesitas conexión a Internet para descargar modelos y participar en reuniones en línea.

## Certification notes

Kuali is a Rust/Tauri desktop app. The runFullTrust capability is needed to run its Win32 process, load native speech inference libraries, use the system tray and receive user-initiated audio from its browser extension through a local WebSocket. Kuali does not require administrator privileges.

Launch Kuali and select a Whisper model. After the model downloads, import a short speech recording you have permission to use. Verify that the transcript appears in the library. No Kuali account or paid AI provider is required. Live integrations require a Discord bot or the browser extension. The Store handles all Windows app updates.

- [Privacy policy](https://github.com/igarrux/kuali/blob/main/PRIVACY.md)
- [Support](https://github.com/igarrux/kuali/issues)
- [Setup guide](https://kuali.igarrux.com/guides/)
