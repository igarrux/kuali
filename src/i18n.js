import { RUSSIAN_TRANSLATIONS } from "./i18n-ru.js";

export const ENGLISH_TRANSLATIONS = Object.freeze({
  "Saltar al contenido": "Skip to content",
  "Ir a Inicio": "Go to Home",
  "Tu memoria para reuniones": "Your memory for meetings",
  Estado: "Status",
  "Iniciando…": "Starting…",
  Guía: "Guide",
  Carpeta: "Folder",
  Ajustes: "Settings",
  "Abrir la carpeta de reuniones": "Open meetings folder",
  "Navegación principal": "Main navigation",
  Inicio: "Home",
  Tareas: "Tasks",
  Preguntar: "Ask",
  "Preguntar a la IA sobre tus reuniones": "Ask AI about your meetings",
  "Memoria de reuniones": "Meeting memory",
  "Importar audio": "Import audio",
  "Audio local": "Local audio",
  "Importar y diarizar audio": "Import and diarize audio",
  "Separa voces y transcribe un archivo en este equipo. Los hablantes sin nombre quedan como Participante 1, Participante 2…":
    "Separate voices and transcribe a file on this computer. Unnamed speakers remain Participant 1, Participant 2…",
  "Archivo de audio": "Audio file",
  "Ningún archivo seleccionado": "No file selected",
  "Elegir archivo…": "Choose file…",
  "WAV, MP3, M4A/AAC, FLAC y OGG (Vorbis)": "WAV, MP3, M4A/AAC, FLAC, and OGG (Vorbis)",
  "Número de hablantes": "Number of speakers",
  "Detectar automáticamente": "Detect automatically",
  "Indicar cuántos": "Specify a number",
  Cantidad: "Count",
  "La cantidad orienta la separación. Si distingue menos voces, guardará la transcripción con un aviso. El modo automático también estima; el ruido y las voces superpuestas pueden afectar el resultado.":
    "The count guides speaker separation. If fewer voices can be distinguished, the transcript will be saved with a notice. Automatic mode also estimates; noise and overlapping voices may affect the result.",
  "El audio se procesa localmente. Se descargarán unos 33 MB para distinguir voces; descarga también un modelo de transcripción en Ajustes para transcribir sin conexión.":
    "Audio is processed locally. About 33 MB will be downloaded to distinguish voices; also download a transcription model in Settings to transcribe offline.",
  "Con el resumen automático activado, la IA configurada analizará la transcripción para deducir nombres y resumir; puede ser un servicio remoto. Solo asigna nombres con evidencia, sin confirmar identidades. También puedes importar sin IA.":
    "With automatic summaries enabled, your configured AI will analyze the transcript to infer names and summarize; it may be a remote service. Names require evidence and do not confirm identities. You can also import without AI.",
  "Diarizar y transcribir": "Diarize and transcribe",
  "Procesando…": "Processing…",
  "Cancelar importación": "Cancel import",
  "Cancelando… Kuali terminará el paso actual.": "Cancelling… Kuali will finish the current step.",
  "Preparando la importación…": "Preparing import…",
  "Descargando modelos para distinguir voces…": "Downloading speaker models…",
  "Preparando el audio…": "Preparing audio…",
  "Separando hablantes…": "Separating speakers…",
  "Transcribiendo las intervenciones…": "Transcribing speech…",
  "Guardando en la biblioteca…": "Saving to library…",
  "Identificando participantes y creando resumen…": "Identifying participants and creating summary…",
  "No se pudo elegir el archivo: {error}": "Could not choose the file: {error}",
  "No se pudo importar el audio: {error}": "Could not import audio: {error}",
  "No se pudo cancelar: {error}": "Could not cancel: {error}",
  "Importación cancelada. Puedes volver a intentarlo con el mismo archivo.":
    "Import cancelled. You can try again with the same file.",
  "Audio importado": "Audio imported",
  "{count} voz detectada": "{count} detected voice",
  "{count} voces detectadas": "{count} detected voices",
  "La separación es una estimación y puede dividir o mezclar voces.":
    "Speaker separation is an estimate and may split or combine voices.",
  "Indicaste {requested} voces y se detectaron {detected}. La transcripción está guardada; revisa quién habla en cada intervención.":
    "You specified {requested} voices and {detected} were detected. The transcript is saved; review who speaks in each turn.",
  "No se pudo completar el análisis con IA: {error}. La transcripción sigue disponible.":
    "AI analysis could not be completed: {error}. The transcript is still available.",
  "Archivos de audio": "Audio files",
  "Voces superpuestas": "Overlapping voices",
  "Pregunta en lenguaje natural sobre todo lo que Kuali ha escuchado.":
    "Ask in plain language about everything Kuali has listened to.",
  "Nueva conversación": "New conversation",
  "Tu pregunta": "Your question",
  "Busca en toda tu biblioteca local.": "Searches your entire local library.",
  "Pregunta sobre tus reuniones…": "Ask about your meetings\u2026",
  "Prueba con algo así:": "Try something like:",
  "¿Qué quedó pendiente de la última reunión?":
    "What is still pending from the last meeting?",
  "¿Qué decidimos sobre el despliegue?": "What did we decide about the rollout?",
  "¿De qué se habló esta semana?": "What was discussed this week?",
  "De estas reuniones": "From these meetings",
  "Escribe una pregunta un poco más concreta.": "Write a slightly more specific question.",
  "Buscando en tus reuniones…": "Searching your meetings…",
  "No encontré nada sobre eso en tus reuniones.":
    "I found nothing about that in your meetings.",
  "Quién eres": "Who you are",
  "Cómo apareces en las reuniones, para que Kuali entienda «¿qué me quedó pendiente?».":
    "How you appear in meetings, so Kuali understands \u201cwhat is still pending for me?\u201d.",
  "Tus nombres en las reuniones": "Your names in meetings",
  "Juan Sebastián, juansebas": "Alex Rivera, alexr",
  "Separa varios con comas. En Discord Kuali ya sabe quién eres; esto hace falta para Meet, Teams y Zoom, donde no hay ninguna cuenta que comprobar.":
    "Separate several with commas. On Discord Kuali already knows who you are; this is what makes it work on Meet, Teams and Zoom, where there is no account to check.",
  "Activa las preguntas sobre reuniones": "Turn on questions about meetings",
  "Termina de preparar las preguntas": "Finish preparing questions",
  "Actualizando la memoria de reuniones": "Updating meeting memory",
  "Kuali está incorporando reuniones nuevas antes de responder.":
    "Kuali is adding new meetings before answering.",
  "Las preguntas volverán automáticamente cuando termine.":
    "Questions will return automatically when it finishes.",
  "El índice de reuniones no está disponible": "The meeting index is unavailable",
  "Tus reuniones siguen guardadas, pero Kuali no puede consultar el buscador local.":
    "Your meetings are still saved, but Kuali cannot access local search right now.",
  "Reinicia Kuali para volver a abrir el índice.":
    "Restart Kuali to reopen the index.",
  "Hay reuniones sin indexar": "Some meetings are not indexed",
  "Comprobando el índice de reuniones": "Checking the meeting index",
  "Kuali pausó las preguntas para no responder con una biblioteca incompleta.":
    "Kuali paused questions so it does not answer from an incomplete library.",
  "Kuali está verificando que toda la biblioteca esté disponible antes de responder.":
    "Kuali is checking that the entire library is available before answering.",
  "Abre las reuniones marcadas «No indexada» y usa «Reindexar».":
    "Open meetings marked “Not indexed” and use “Reindex”.",
  "Falta el modelo de búsqueda": "The search model is missing",
  "Descarga el modelo local para buscar por significado en tus reuniones.":
    "Download the local model to search your meetings by meaning.",
  "La descarga ocurre una sola vez y se guarda en tu equipo.":
    "The download happens once and stays on your computer.",
  "Descargar modelo": "Download model",
  "Terminar indexación": "Finish indexing",
  "El buscador todavía no está listo": "Search is not ready yet",
  "Kuali no puede confirmar que toda la biblioteca esté lista para responder.":
    "Kuali cannot confirm that the entire library is ready for questions.",
  "Las preguntas seguirán bloqueadas para evitar respuestas incompletas.":
    "Questions will remain blocked to prevent incomplete answers.",
  "Para responder bien, Kuali necesita un modelo que entiende el significado de lo que se dijo, no solo las palabras exactas. Así encuentra «cortafuegos» cuando preguntas por «firewall».":
    "To answer well, Kuali needs a model that understands what was meant, not only the exact words. That is how it finds \u201ccortafuegos\u201d when you ask about \u201cfirewall\u201d.",
  "de descarga, una sola vez": "to download, once",
  "Sin reuniones que indexar": "No meetings to index",
  "Indexar {n} fragmentos de tus reuniones actuales":
    "Index {n} passages from your existing meetings",
  "Todo ocurre en tu equipo; el modelo no envía nada a ningún sitio":
    "Everything happens on your computer; the model sends nothing anywhere",
  "La indexación tarda aproximadamente {time}. Puedes seguir usando Kuali mientras ocurre.":
    "Indexing takes about {time}. You can keep using Kuali while it runs.",
  "Descargar y activar": "Download and turn on",
  "Indexar y activar": "Index and turn on",
  "Preparando…": "Preparing\u2026",
  "Descargando el modelo… {done} de {total}": "Downloading the model\u2026 {done} of {total}",
  "Indexando {done} de {total} fragmentos · quedan {time}":
    "Indexing {done} of {total} passages \u00b7 {time} left",
  "Indexando {done} de {total} fragmentos": "Indexing {done} of {total} passages",
  "menos de un minuto": "less than a minute",
  "un minuto": "one minute",
  "{n} minutos": "{n} minutes",
  Ahora: "Now",
  "En vivo": "Live",
  Biblioteca: "Library",
  Reuniones: "Meetings",
  "Buscar en la biblioteca": "Search the library",
  "Canal, etiqueta, carpeta o contenido…": "Channel, tag, folder, or content…",
  "0 seleccionadas": "0 selected",
  Todas: "All",
  Ninguna: "None",
  Eliminar: "Delete",
  Cancelar: "Cancel",
  "Reuniones por canal": "Meetings by channel",
  "Tus reuniones aparecerán aquí cuando Kuali termine de escucharlas.":
    "Your meetings will appear here when Kuali finishes listening.",
  "Audio y transcripciones locales": "Local audio and transcripts",
  "Configuración inicial": "Initial setup",
  "Preparemos a Kuali": "Let's get Kuali ready",
  "Solo necesita el bot de Discord. Seguir a un usuario concreto es opcional.":
    "Only the Discord bot is required. Following a specific user is optional.",
  "Kuali usa un bot invitado al servidor; nunca automatiza tu cuenta personal.":
    "Kuali uses a bot invited to the server; it never automates your personal account.",
  "Completar configuración": "Complete setup",
  "Seguimiento automático": "Automatic following",
  "Kuali está listo para una llamada": "Kuali is ready for a call",
  "Entra a un canal de voz de Discord. Kuali te seguirá y empezará a transcribir.":
    "Join a Discord voice channel. Kuali will follow you and start transcribing.",
  "Estado de preparación": "Readiness status",
  Conectado: "Connected",
  "Entrada a llamadas": "Joining calls",
  "Preparando…": "Preparing…",
  "Extensión web": "Web extension",
  Procesamiento: "Processing",
  "En tu equipo": "On your computer",
  "Pausar seguimiento de Discord": "Pause Discord following",
  Hoy: "Today",
  Ayer: "Yesterday",
  "Últimos 7 días": "Last 7 days",
  "Últimos 30 días": "Last 30 days",
  "Última semana": "Last week",
  "Últimos 3 meses": "Last 3 months",
  "Elige el día final del rango.": "Choose the last day of the range.",
  "Quitar filtros": "Clear filters",
  "Por reunión": "By meeting",
  "Por persona": "By person",
  "Buscar una tarea o una persona…": "Search a task or a person…",
  "Ver la transcripción en vivo": "See the live transcript",
  "Terminando la transcripción…": "Finishing the transcript…",
  "Obteniendo el resumen…": "Getting the summary…",
  "Agrupar reuniones": "Group meetings",
  "Agrupar por canal": "Group by channel",
  "Agrupar por fecha": "Group by date",
  "Agrupar tareas": "Group tasks",
  "Días del mes": "Days of the month",
  "Mes anterior": "Previous month",
  "Mes siguiente": "Next month",
  "Rangos rápidos": "Quick ranges",
  "Cambia la fecha, la persona o el estado para ver más.":
    "Change the date, the person, or the status to see more.",
  Notas: "Notes",
  "Las notas aparecerán al terminar la llamada.": "Notes will appear when the call ends.",
  "Nadie pidió apuntar nada en esta reunión.": "Nobody asked to note anything in this meeting.",
  "Genera el resumen para extraer las notas de esta reunión.":
    "Generate the summary to extract this meeting's notes.",
  Etiqueta: "Tag",
  "Añadir una etiqueta": "Add a tag",
  "Nombre de la etiqueta…": "Tag name…",
  "Pulsa Intro para añadirla.": "Press Enter to add it.",
  "Pulsa Intro para crear «{tag}».": "Press Enter to create “{tag}”.",
  "Quitar la etiqueta {tag}": "Remove the {tag} tag",
  "Sin etiqueta": "Untagged",
  "Agrupar por etiqueta": "Group by tag",
  etiquetas: "tags",
  "Últimas reuniones": "Latest meetings",
  "Sin tareas pendientes": "No pending tasks",
  "Ver la transcripción": "See the transcript",
  "Seguimiento de Discord": "Discord following",
  "Kuali entra solo a tus llamadas": "Kuali joins your calls on its own",
  "En pausa · entra con /grabar": "Paused · join with /record",
  "Abrir Kuali": "Open Kuali",
  "Salir de Kuali": "Quit Kuali",
  "Todavía no hay reuniones guardadas.": "No saved meetings yet.",
  "Abrir todo": "Expand all",
  "Cerrar todo": "Collapse all",
  "Mover a…": "Move to…",
  Carpetas: "Folders",
  "Nueva carpeta": "New folder",
  "Crea, renombra o elimina carpetas de la biblioteca.":
    "Create, rename, or delete library folders.",
  "{count} reunión": "{count} meeting",
  "{count} reuniones": "{count} meetings",
  "Mover el grupo a…": "Move the group to…",
  "Mover a una carpeta": "Move to a folder",
  "Elige la carpeta de esta reunión.": "Choose this meeting's folder.",
  "Elige la carpeta de {count} reuniones.": "Choose the folder for {count} meetings.",
  "Crear una carpeta nueva…": "Create a new folder…",
  "Quitar de la carpeta": "Remove from folder",
  "Todavía no hay carpetas. Crea la primera abajo.":
    "No folders yet. Create the first one below.",
  "Renombrar la carpeta": "Rename folder",
  "Eliminar la carpeta": "Delete folder",
  "¿Eliminar la carpeta «{folder}»?": "Delete the “{folder}” folder?",
  "Las reuniones no se borran: vuelven a quedar sin carpeta.":
    "The meetings are not deleted: they simply become unfiled.",
  "Eliminar carpeta": "Delete folder",
  "Movido a «{folder}»": "Moved to “{folder}”",
  "Ya no está en ninguna carpeta": "No longer in a folder",
  "Sin carpeta": "Unfiled",
  "Agrupar por carpeta": "Group by folder",
  carpetas: "folders",
  "Canal sin nombre": "Unnamed channel",
  "Servidor sin nombre": "Unnamed server",
  "{count} canal": "{count} channel",
  "{count} canales": "{count} channels",
  "Agrupar por servidor": "Group by server",
  "Reuniones recientes": "Recent meetings",
  "Tareas pendientes": "Pending tasks",
  "Ver todas": "See all",
  "No hay tareas pendientes.": "No pending tasks.",
  "Abrir la reunión": "Open the meeting",
  "Todo hecho": "All done",
  "Más acciones": "More actions",
  Exportar: "Export",
  "Consultando el índice…": "Checking the index…",
  Indexada: "Indexed",
  "Indexación pendiente": "Indexing pending",
  "No indexada": "Not indexed",
  "Índice no disponible": "Index unavailable",
  Reindexar: "Reindex",
  "Indexando…": "Indexing…",
  "Indexando esta reunión…": "Indexing this meeting…",
  "No se pudo comprobar el índice. Puedes reintentar.":
    "The index could not be checked. You can try again.",
  "No se pudo reindexar: {error}": "Could not reindex: {error}",
  "Guardar como Markdown": "Save as Markdown",
  "Guardar como JSON": "Save as JSON",
  "Estado de las tareas": "Task status",
  "Trabajo pendiente": "Pending work",
  "Todo lo acordado, sin tener que recordar en qué llamada se dijo.":
    "Everything agreed, without having to remember which call it came from.",
  "0 pendientes": "0 pending",
  "Filtros de tareas": "Task filters",
  Buscar: "Search",
  "Escribe una tarea…": "Type a task…",
  Personas: "People",
  "Todas las personas": "All people",
  "Elegir personas": "Choose people",
  "Buscar persona…": "Search people…",
  "Personas disponibles": "Available people",
  Limpiar: "Clear",
  Listo: "Done",
  "Reunión de origen": "Source meeting",
  Fecha: "Date",
  "Cualquier fecha": "Any date",
  "Elegir rango de fechas": "Choose date range",
  Desde: "From",
  Hasta: "To",
  "Aplicar rango": "Apply range",
  Estado: "Status",
  Pendientes: "Pending",
  Completadas: "Completed",
  "Configuración guiada": "Guided setup",
  "Conecta Kuali a tus reuniones": "Connect Kuali to your meetings",
  "Completa una integración o ambas. Puedes volver aquí en cualquier momento.":
    "Complete either integration or both. You can return here at any time.",
  "Prepara Kuali para tus reuniones": "Prepare Kuali for your meetings",
  "Descarga un modelo local y conecta una integración o ambas. Puedes volver aquí en cualquier momento.":
    "Download a local model and connect either integration or both. You can return here at any time.",
  Obligatorio: "Required",
  "Modelo de transcripción": "Transcription model",
  "Descarga en curso": "Download in progress",
  "Preparando el modelo…": "Preparing model…",
  Recomendado: "Recommended",
  "Large v3 Turbo Q5 es el recomendado por su equilibrio entre calidad y memoria.":
    "Large v3 Turbo Q5 is recommended for its balance of quality and memory use.",
  "Potencia del modelo": "Model performance",
  Ligero: "Light",
  Equilibrado: "Balanced",
  Preciso: "Precise",
  "Máxima precisión": "Highest accuracy",
  "Solo ruso": "Russian only",
  "Transcripción en vivo rápida y precisa para la mayoría de reuniones.":
    "Fast, accurate live transcription for most meetings.",
  "Más fidelidad sin dejar de priorizar una transcripción ágil en tiempo real.":
    "Higher fidelity while still prioritizing responsive real-time transcription.",
  "Mejor reconocimiento en audio difícil, acentos y vocabulario mixto.":
    "Better recognition for difficult audio, accents, and mixed-language vocabulary.",
  "La mayor fidelidad disponible en Kuali, con una cuantización conservadora.":
    "Kuali's highest available fidelity, with conservative quantization.",
  "Reconocimiento dedicado al ruso, con puntuación. Fija el idioma del audio en ruso.":
    "Dedicated Russian recognition with punctuation. Locks the audio language to Russian.",
  "GigaAM v3 — solo ruso, con puntuación": "GigaAM v3 — Russian only, with punctuation",
  "≈ {memory} de RAM": "≈ {memory} RAM",
  Descargado: "Downloaded",
  "{technicalName}. Listo para usar; la RAM indicada es una estimación y varía según el sistema.":
    "{technicalName}. Ready to use; listed RAM is an estimate and varies by system.",
  "{technicalName}. Descarga de {size}; la RAM indicada es una estimación y varía según el sistema.":
    "{technicalName}. {size} download; listed RAM is an estimate and varies by system.",
  "{technicalName} · ≈ {memory} de RAM · ya está descargado.":
    "{technicalName} · ≈ {memory} RAM · already downloaded.",
  "{technicalName} · ≈ {memory} de RAM · descarga de {size}.":
    "{technicalName} · ≈ {memory} RAM · {size} download.",
  "{technicalName} · {size} aprox.": "{technicalName} · approx. {size}",
  "Modelo listo": "Model ready",
  "Usar este modelo": "Use this model",
  "Descargar · {size}": "Download · {size}",
  "Se descargarán {size} en {directory}.": "{size} will be downloaded to {directory}.",
  "Este modelo está listo. Ya puedes completar la configuración inicial.":
    "This model is ready. You can now complete initial setup.",
  "Volver al inicio": "Return home",
  "Descarga un modelo para poder terminar.": "Download a model before finishing.",
  "Descarga el modelo elegido antes de completar la configuración.":
    "Download the selected model before completing setup.",
  "Descargando…": "Downloading…",
  "Descargando {model}": "Downloading {model}",
  "Cancelar descarga": "Cancel download",
  "Cancelando…": "Cancelling…",
  "Descarga cancelada": "Download cancelled",
  "{model} · {percentage}% · {downloaded} de {total}":
    "{model} · {percentage}% · {downloaded} of {total}",
  "{percentage}% · {downloaded} de {total}":
    "{percentage}% · {downloaded} of {total}",
  "{model} · {downloaded}": "{model} · {downloaded}",
  "Transcripción local": "Local transcription",
  "Descarga un modelo para transcribir": "Download a model to transcribe",
  "No hay pesos de Whisper descargados. Elige uno para habilitar la transcripción local.":
    "No Whisper weights are downloaded. Choose one to enable local transcription.",
  "Kuali sigue capturando el audio de la llamada. Cuando termine la descarga, transcribirá todo lo pendiente; no se perderá nada.":
    "Kuali is still capturing the call audio. Once the download finishes, it will transcribe everything waiting; nothing will be lost.",
  "Tus modelos instalados siguen disponibles. El nuevo peso se guarda por separado y puedes cancelar la descarga.":
    "Your installed models remain available. The new weight is stored separately, and you can cancel the download.",
  "La transcripción local estará disponible cuando termine. Puedes cancelar la descarga si elegiste el modelo equivocado.":
    "Local transcription will be available when it finishes. You can cancel the download if you chose the wrong model.",
  "Necesitas al menos un modelo descargado para transcribir.":
    "You need at least one downloaded model to transcribe.",
  "El archivo de {model} estaba dañado. Kuali descargará una copia limpia y conservará el audio de la llamada.":
    "The {model} file was corrupted. Kuali will download a clean copy and preserve the call audio.",
  "La descarga continúa aunque cambies de sección dentro de Kuali.":
    "The download continues even if you switch sections in Kuali.",
  "Descarga fallida": "Download failed",
  "No se pudo completar la descarga. Puedes intentarlo nuevamente.":
    "The download could not be completed. You can try again.",
  "Terminar por ahora": "Finish for now",
  "Opción 1": "Option 1",
  "Sin configurar": "Not configured",
  "Paso 1 de 3": "Step 1 of 3",
  "Crea la aplicación": "Create the application",
  "Pega el token": "Paste the token",
  "Autoriza el servidor": "Authorize the server",
  "Progreso de configuración de Discord": "Discord setup progress",
  "Portal de desarrolladores": "Developer Portal",
  "Crea una aplicación para Kuali": "Create a Kuali application",
  "Abre el portal, inicia sesión y pulsa": "Open the portal, sign in, and select",
  ". Escribe": ". Enter",
  "Discord creará un bot independiente para Kuali; tu cuenta personal nunca se automatiza.":
    "Discord will create an independent bot for Kuali; your personal account is never automated.",
  "Abrir portal de Discord": "Open Discord portal",
  "Si el portal aparece en inglés:": "If the portal appears in English:",
  "Token privado": "Private token",
  "Copia el token y escribe tu usuario": "Copy the token and enter your username",
  "En el panel izquierdo entra en": "In the left sidebar, open",
  "Pulsa": "Select",
  "confirma y copia el valor que muestra Discord.": "confirm, and copy the value Discord shows.",
  "El token es una contraseña. No lo publiques, no lo subas a Git y no lo envíes a nadie.":
    "The token is a password. Do not publish it, commit it to Git, or send it to anyone.",
  "Pega aquí el token copiado": "Paste the copied token here",
  "Kuali comprobará el token y abrirá automáticamente la autorización con los permisos correctos.":
    "Kuali will verify the token and automatically open authorization with the correct permissions.",
  "Autorizar servidor": "Authorize server",
  "Añade Kuali a tu servidor": "Add Kuali to your server",
  "En la ventana de Discord elige": "In the Discord window, select",
  ", selecciona dónde usarás Kuali y pulsa": ", choose where you will use Kuali, and select",
  Autorizar: "Authorize",
  ". Los ámbitos y permisos ya están preparados.": ". The scopes and permissions are already prepared.",
  "Ver canales": "View Channels",
  "Enviar mensajes": "Send Messages",
  "Enviar mensajes en los hilos": "Send Messages in Threads",
  "Insertar enlaces": "Embed Links",
  "Adjuntar archivos": "Attach Files",
  Conectar: "Connect",
  Hablar: "Speak",
  "Usar actividad de voz": "Use Voice Activity",
  "Kuali no solicita": "Kuali does not request",
  "Kuali no solicita Administrador ni acceso para leer tu historial de mensajes.":
    "Kuali does not request Administrator or access to read your message history.",
  "ni acceso para leer tu historial de mensajes.": "or access to read your message history.",
  "Abrir autorización otra vez": "Open authorization again",
  "Ya autoricé · conectar": "I authorized it · connect",
  "Comprobando token…": "Checking token…",
  "Autorización de Discord abierta": "Discord authorization opened",
  "Tu usuario de Discord": "Your Discord username",
  "@tu_usuario": "@your_username",
  "Usa el": "Use the",
  "no el nombre visible del perfil.": "not the visible profile name.",
  "Abre tu perfil desde la esquina inferior izquierda de Discord y pulsa el icono de copiar junto a tu usuario.":
    "Open your profile from the bottom-left corner of Discord and select the copy icon beside your username.",
  "Después podrás cambiar el token o el usuario en Ajustes → Discord.":
    "You can change the token or username later in Settings → Discord.",
  "Discord está conectado. Ya puedes terminar la guía.":
    "Discord is connected. You can now finish the guide.",
  "Invita a Kuali al canal de voz en el que estás, aunque el seguimiento esté apagado.":
    "Invite Kuali to your current voice channel even when automatic following is off.",
  "Ver transcripción completa": "View full transcript",
  "Ver ejemplo": "View example",
  "Ver en grande": "View larger",
  "Ampliar imagen de ejemplo": "Enlarge example image",
  "Guía de Discord": "Discord guide",
  "Vista ampliada": "Expanded view",
  "Cerrar imagen": "Close image",
  "El botón aparece debajo del resumen y entrega el texto completo de forma privada.":
    "The button appears below the summary and sends the full text privately.",
  "Si cambias tu @usuario, actualízalo en Ajustes → Discord para que Kuali vuelva a reconocerte.":
    "If you change your @username, update it in Settings → Discord so Kuali can recognize you again.",
  "Atrás": "Back",
  Siguiente: "Next",
  "Opción 2": "Option 2",
  "Chrome Web Store": "Chrome Web Store",
  "Instala la extensión": "Install the extension",
  "Progreso de configuración de la extensión": "Extension setup progress",
  Navegador: "Browser",
  "Instala Kuali desde Chrome Web Store": "Install Kuali from the Chrome Web Store",
  "Elige el navegador donde usarás Meet, Teams o Zoom. Kuali abrirá su ficha oficial para que solo tengas que pulsar":
    "Choose the browser where you use Meet, Teams, or Zoom. Kuali will open its official listing so you only need to select",
  Instalar: "Install",
  "Instalar la extensión de Kuali": "Install the Kuali extension",
  "Instalar en Chrome": "Install in Chrome",
  "Instalar en Edge": "Install in Edge",
  "Instalar en Brave": "Install in Brave",
  "Instalar en Arc": "Install in Arc",
  "Chrome Web Store también permite instalar extensiones en Edge, Brave y Arc.":
    "The Chrome Web Store also supports installing extensions in Edge, Brave, and Arc.",
  "Meet, Teams y Zoom": "Meet, Teams, and Zoom",
  "Google Meet tiene soporte estable. Microsoft Teams y Zoom tienen soporte experimental y parcial.":
    "Google Meet has stable support. Microsoft Teams and Zoom have experimental, partial support.",
  "Google Meet tiene soporte estable. Microsoft Teams, Zoom y Yandex Telemost tienen soporte experimental y parcial.":
    "Google Meet has stable support. Microsoft Teams, Zoom, and Yandex Telemost have experimental, partial support.",
  "Instalación manual": "Manual installation",
  "Úsala solamente si la tienda no está disponible. Abre el administrador del navegador, activa":
    "Use this only when the store is unavailable. Open the browser's extension manager, enable",
  "y pulsa": "and select",
  "Abrir el administrador de extensiones": "Open the extensions manager",
  "Abrir en Chrome": "Open in Chrome",
  "Abrir en Edge": "Open in Edge",
  "Abrir en Brave": "Open in Brave",
  "Abrir en Arc": "Open in Arc",
  ", pega esta ruta y confirma.": ", paste this path, and confirm.",
  "Abre la página de extensiones": "Open the extensions page",
  "Elige el navegador donde usarás Meet, Teams o Zoom. Kuali abrirá directamente su administrador de extensiones.":
    "Choose the browser where you use Meet, Teams, or Zoom. Kuali will open its extension manager directly.",
  "Abrir extensiones del navegador": "Open browser extensions",
  "Administrador de extensiones": "Extension manager",
  "Activa “Modo desarrollador”": "Enable “Developer mode”",
  "Busca el interruptor": "Find the",
  "en la página que se abrió y actívalo. Al hacerlo aparecerá el botón":
    "toggle on the page that opened and enable it. The following button will appear:",
  "Carpeta de Kuali": "Kuali folder",
  "Carga la extensión": "Load the extension",
  "Pulsa": "Select",
  "En el selector de carpetas presiona": "In the folder picker, press",
  "pega la ruta y confirma.": "paste the path, and confirm.",
  "Buscando carpeta…": "Finding folder…",
  "Copiar ruta": "Copy path",
  "Mostrar carpeta en Finder": "Show folder in Finder",
  "Barra del navegador": "Browser toolbar",
  "Fija Kuali para tenerlo a mano": "Pin Kuali for quick access",
  "Abre el menú de extensiones del navegador y fija": "Open the browser's extensions menu and pin",
  "Así podrás iniciar o detener una grabación desde cualquier reunión.":
    "This lets you start or stop recording from any meeting.",
  "Prueba rápida": "Quick test",
  "Comprueba que Kuali está disponible": "Check that Kuali is available",
  "Mantén abierta la aplicación, entra a una reunión y pulsa el icono de Kuali. La extensión debe indicar que la app está conectada y permitirte grabar.":
    "Keep the app open, join a meeting, and select the Kuali icon. The extension should report that the app is connected and let you record.",
  "El puerto predeterminado es": "The default port is",
  "Solo necesitas tocarlo si lo cambiaste en Ajustes → Integraciones.":
    "You only need to change it if you changed it under Settings → Integrations.",
  Enlace: "Link",
  Dirección: "Address",
  "No pude abrir {browser}. Pega el enlace copiado en ese navegador.":
    "I could not open {browser}. Paste the copied link into that browser.",
  "No pude abrir {browser}. Pega la dirección copiada en ese navegador.":
    "I could not open {browser}. Paste the copied address into that browser.",
  Reunión: "Meeting",
  "Sacar de la llamada": "Leave the call",
  "Rehacer resumen": "Regenerate summary",
  Transcripción: "Transcript",
  "Seguir en vivo": "Follow live",
  Resumen: "Summary",
  "Información de la reunión": "Meeting information",
  "Filtrar por persona": "Filter by person",
  "Solo aparecen personas con tareas": "Only people with tasks are shown",
  "Filtrar tareas por persona": "Filter tasks by person",
  "Configura cada parte de Kuali por separado.": "Configure each part of Kuali separately.",
  Cerrar: "Close",
  "Secciones de ajustes": "Settings sections",
  "Conexión y llamadas": "Connection and calls",
  "Whisper y vocabulario": "Whisper and vocabulary",
  "Proveedor y tareas": "Provider and tasks",
  "Navegador y webhooks": "Browser and webhooks",
  "Inicio y ayuda": "Startup and help",
  "El bot que entra contigo al canal y publica los resultados.":
    "The bot that joins your channel and posts the results.",
  "Token del bot": "Bot token",
  "Se guarda en tu equipo con permisos 0600. Lo sacas del":
    "It is stored on your computer with 0600 permissions. Get it from",
  "del portal de desarrolladores.": "in the Developer Portal.",
  Opcional: "Optional",
  "Tu usuario de Discord": "Your Discord username",
  "Escribe el @usuario real, no el nombre visible. Kuali buscará tu cuenta; si lo dejas vacío, entra únicamente mediante":
    "Enter the real @username, not the display name. Kuali will find your account; if left blank, it only joins through",
  "Seguirme automáticamente al entrar a una llamada": "Automatically follow me into a call",
  "Puedes apagarlo sin borrar tu cuenta vinculada. Kuali seguirá disponible mediante":
    "You can turn it off without removing your linked account. Kuali remains available through",
  "Aviso de consentimiento obligatorio": "Required consent notice",
  "Kuali lo dice en voz alta, lo publica en el chat y registra la entrega al entrar y cada vez que llega una persona nueva.":
    "Kuali says it aloud, posts it in chat, and logs its delivery when joining and whenever a new person arrives.",
  "Salir cuando el canal se quede vacío": "Leave when the channel is empty",
  "Publicar tareas y accesos al resumen en el canal al terminar":
    "Post action items and summary links to the channel when finished",
  "Solo quienes estuvieron en la llamada pueden leer la reunión":
    "Only the people who were in the call can read the meeting",
  "La tarjeta del canal queda sin contenido y cada participante recibe el resumen, las decisiones y la transcripción en un mensaje privado con los botones o con":
    "The channel card carries no content, and each participant receives the summary, decisions, and transcript in a private message through the buttons or with",
  "Whisper escucha localmente; el audio no sale de tu equipo.":
    "Whisper listens locally; audio never leaves your computer.",
  Reconocimiento: "Recognition",
  "Calidad, velocidad e idioma del audio.": "Audio quality, speed, and language.",
  "Modelo de Whisper": "Whisper model",
  "Idioma del audio": "Audio language",
  "Este modelo solo reconoce ruso.": "This model recognizes Russian only.",
  Español: "Spanish",
  Inglés: "English",
  "Detectar automáticamente (no recomendado)": "Detect automatically (not recommended)",
  Sugeridos: "Suggested",
  "Todos los idiomas": "All languages",
  "El idioma y el vocabulario se fijan al entrar y se aplican desde la próxima llamada. Detectar automáticamente decide idioma en cada turno de habla, y en las respuestas cortas se equivoca: un «ajá» de medio segundo puede acabar transcrito en ruso.":
    "Language and vocabulary are locked when joining and apply from the next call. Automatic detection decides a language for every speaking turn and can fail on short replies: a half-second “uh-huh” may be transcribed in Russian.",
  "Vocabulario personalizado": "Custom vocabulary",
  "Nombres propios y términos técnicos con su escritura exacta.":
    "Proper names and technical terms with their exact spelling.",
  "Añadir término": "Add term",
  "Ej.: nombre del proyecto…": "E.g. project name…",
  Añadir: "Add",
  "Whisper usará estas grafías como contexto desde la próxima llamada.":
    "Whisper will use these spellings as context starting with the next call.",
  "El modelo seleccionado no usa el vocabulario personalizado; se conserva para los modelos de Whisper.":
    "The selected model does not use the custom vocabulary; it is kept for Whisper models.",
  Almacenamiento: "Storage",
  "Dónde guardar los pesos descargables del modelo.": "Where to store downloadable model weights.",
  "Carpeta de los modelos": "Models folder",
  "Elegir…": "Choose…",
  "Descargar el modelo seleccionado": "Download selected model",
  "Pesos descargados": "Downloaded weights",
  "Cada botón elimina solamente el peso indicado.": "Each button removes only the indicated weight.",
  "Resúmenes y tareas": "Summaries and tasks",
  "Decide si Kuali puede procesar las transcripciones con un LLM.":
    "Choose whether Kuali may process transcripts with an LLM.",
  "Al activarlo, Kuali usa el proveedor configurado cuando termina una reunión. Si está apagado, ninguna transcripción se envía a un LLM.":
    "When enabled, Kuali uses the configured provider after a meeting ends. When disabled, no transcript is sent to an LLM.",
  Proveedor: "Provider",
  "Una sesión que ya tengas iniciada, o una clave de API.":
    "An existing signed-in session or an API key.",
  "Proveedor del resumen": "Summary provider",
  "Ajustes del proveedor": "Provider settings",
  "Clave de API": "API key",
  Ver: "Show",
  Ocultar: "Hide",
  "Dirección del servidor": "Server address",
  "Debe terminar donde empieza": "It must end where",
  "starts.": "starts.",
  Modelo: "Model",
  "Predeterminado…": "Default…",
  Actualizar: "Refresh",
  "Probar conexión": "Test connection",
  "Idioma del resumen": "Summary language",
  "Automático…": "Automatic…",
  "Si lo dejas vacío, cada resumen sale en el idioma de la reunión.":
    "Leave it empty and every summary comes out in the language of the meeting.",
  Integraciones: "Integrations",
  "Conecta reuniones del navegador y avisa a otras aplicaciones.":
    "Connect browser meetings and notify other applications.",
  "Reuniones del navegador": "Browser meetings",
  "Comprobando…": "Checking…",
  "Escuchar reuniones del navegador": "Listen to browser meetings",
  "Solo abre un receptor local; no expone nada a tu red.":
    "Only opens a local receiver; nothing is exposed to your network.",
  "Puerto local de la extensión": "Extension local port",
  "Debe ser el mismo puerto configurado en la extensión. Por defecto: 9099.":
    "It must match the port configured in the extension. Default: 9099.",
  Evento: "Event",
  "Kuali hace un": "Kuali sends a",
  "después del resumen. Envía la transcripción íntegra con hablantes y tiempos, participantes, puntos clave, decisiones, tareas y preguntas. El audio nunca se envía.":
    "after the summary. It includes the full transcript with speakers and timestamps, participants, key points, decisions, tasks, and questions. Audio is never sent.",
  Firma: "Signature:",
  sobre: "over",
  "webhook-id.webhook-timestamp.cuerpo": "webhook-id.webhook-timestamp.body",
  "usando el secreto": "using the secret",
  "usando el secreto compartido.": "using the shared secret.",
  "Aplicaciones suscritas": "Subscribed applications",
  "Pueden escuchar todos los canales o solamente uno.": "They can listen to all channels or just one.",
  "Añadir aplicación": "Add application",
  "Aún no hay aplicaciones suscritas.": "There are no subscribed applications yet.",
  Aplicación: "Application",
  "Haz que Kuali esté disponible antes de que empiece la llamada.":
    "Make Kuali available before the call starts.",
  "Idioma de la interfaz": "Interface language",
  "🌐 Automático (idioma del sistema)": "🌐 Automatic (system language)",
  "Automático (idioma del sistema)": "Automatic (system language)",
  "Solo cambia la interfaz; no modifica el idioma del audio ni del resumen.":
    "Only changes the interface; it does not affect audio or summary language.",
  "Abrir Kuali al iniciar sesión en este Mac": "Open Kuali when you sign in to this Mac",
  "El receptor de la extensión y el seguimiento de Discord quedarán listos automáticamente.":
    "The extension receiver and Discord following will be ready automatically.",
  "Actualizar Kuali automáticamente": "Update Kuali automatically",
  "Instala las versiones firmadas cuando no hay reuniones ni resúmenes en curso.":
    "Installs signed releases when no meetings or summaries are in progress.",
  Actualizaciones: "Updates",
  "Kuali busca actualizaciones al iniciar y periódicamente.":
    "Kuali checks for updates at startup and periodically.",
  "Buscar ahora": "Check now",
  "Actualizar y reiniciar": "Update and restart",
  "¿Necesitas volver a configurar algo?": "Need to configure something again?",
  "La guía de Discord y Meet siempre está disponible desde Inicio.":
    "The Discord and Meet guide is always available from Home.",
  "Abrir guía": "Open guide",
  "Zona de peligro": "Danger zone",
  "Borrar todos los datos de Kuali": "Delete all Kuali data",
  "Borrar todos los datos de Kuali…": "Delete all Kuali data…",
  "Configuración, reuniones y pesos descargados.": "Settings, meetings, and downloaded weights.",
  "Devuelve la aplicación al estado de una instalación nueva.":
    "Returns the app to the state of a fresh installation.",
  "Borrar todos los datos…": "Delete all data…",
  "Restablecimiento total": "Full reset",
  "¿Borrar todos los datos de Kuali?": "Delete all Kuali data?",
  "Esta acción no se puede deshacer. Se eliminarán:":
    "This action cannot be undone. The following will be deleted:",
  "Configuración, bots vinculados, claves, webhooks y preferencias.":
    "Settings, linked bots, keys, webhooks, and preferences.",
  "Reuniones, transcripciones, tareas y registros de consentimiento.":
    "Meetings, transcripts, tasks, and consent logs.",
  "Todos los pesos descargados de Whisper, incluso en la carpeta externa elegida.":
    "All downloaded Whisper weights, including those in the selected external folder.",
  "Kuali conservará Silero, el motor de Whisper, la extensión y cualquier archivo ajeno.":
    "Kuali will keep Silero, the Whisper engine, the extension, and all unrelated files.",
  "Para confirmar, escribe exactamente:": "To confirm, type exactly:",
  "Frase de confirmación": "Confirmation phrase",
  "Dejar Kuali como recién instalado": "Reset Kuali as if newly installed",
  "Borrar todo y reiniciar": "Delete everything and restart",
  "Borrando y reiniciando…": "Deleting and restarting…",
  "Kuali se reiniciará como una instalación nueva.":
    "Kuali will restart as a fresh installation.",
  "No se pudo restablecer Kuali: {error}": "Kuali could not be reset: {error}",
  "Guardar cambios": "Save changes",
  Seleccionar: "Select",
  "Eliminar…": "Delete…",
  Confirmar: "Confirm",
  "¿Estás seguro?": "Are you sure?",

  // Runtime strings.
  Desconectado: "Disconnected",
  "Esperando llamada": "Waiting for a call",
  "Entrando…": "Joining…",
  Transcribiendo: "Transcribing",
  "Terminando transcripción…": "Finishing transcript…",
  "Sacando el resumen…": "Generating summary…",
  "Verificando modelo…": "Verifying model…",
  "Cargando el modelo…": "Loading the model…",
  Desactivado: "Disabled",
  "Sin conexión": "Not connected",
  Editar: "Edit",
  "Cancelar edición": "Cancel editing",
  "En llamada": "In a call",
  Automático: "Automatic",
  Manual: "Manual",
  "/grabar listo": "/grabar or /record ready",
  "En pausa": "Paused",
  Desactivada: "Disabled",
  "Activar seguimiento de Discord": "Enable Discord following",
  "Entrada manual": "Manual joining",
  "Buscando…": "Searching…",
  "No se pudo buscar.": "Search failed.",
  "Reuniones del navegador": "Browser meetings",
  participante: "participant",
  participantes: "participants",
  seleccionada: "selected",
  seleccionadas: "selected",
  "Eliminar carpeta…": "Delete folder…",
  "Eliminar reunión…": "Delete meeting…",
  "Eliminando…": "Deleting…",
  "Reunión eliminada": "Meeting deleted",
  "Sin asignar": "Unassigned",
  "No hay personas que coincidan.": "No matching people.",
  "La fecha inicial debe ser anterior a la fecha final.":
    "The start date must be earlier than the end date.",
  pendiente: "pending",
  pendientes: "pending",
  "Todavía no hay tareas": "There are no tasks yet",
  "No hay tareas con estos filtros": "No tasks match these filters",
  "Conecta el bot primero": "Connect the bot first",
  "Terminar guía": "Finish guide",
  "Seguimiento configurado": "Following configured",
  "Bot configurado": "Bot configured",
  "Kuali disponible": "Kuali available",
  "No se encontró la carpeta": "Folder not found",
  "Pega el token del bot para continuar.": "Paste the bot token to continue.",
  "Escribe tu @usuario de Discord para activar el seguimiento automático.":
    "Enter your Discord @username to enable automatic following.",
  "Guardando y conectando…": "Saving and connecting…",
  "Usuario de Discord reconocido; seguimiento automático activado":
    "Discord user recognized; automatic following enabled",
  "Resumen listo": "Summary ready",
  "Aplicación sin nombre": "Unnamed application",
  Quitar: "Remove",
  "Nombre de la aplicación": "Application name",
  "Ej.: Tareas internas": "E.g. Internal tasks",
  "URL receptora": "Receiver URL",
  "Reuniones que recibirá": "Meetings it will receive",
  "Secreto para verificar la firma": "Secret used to verify the signature",
  Copiar: "Copy",
  Regenerar: "Regenerate",
  "Enviar prueba": "Send test",
  "Enviando…": "Sending…",
  "Consultando los modelos disponibles…": "Checking available models…",
  "Escribe el identificador exacto tal y como lo nombra el proveedor.":
    "Enter the exact identifier used by the provider.",
  "Probando…": "Testing…",
  "Todavía no hay pesos descargados en esta carpeta.":
    "There are no downloaded weights in this folder yet.",
  "Whisper admite hasta 64 términos personalizados en Kuali.":
    "Kuali supports up to 64 custom terms for Whisper.",
  "El puerto de la extensión debe estar entre 1 y 65535.":
    "The extension port must be between 1 and 65535.",
  "Guardando y moviendo pesos…": "Saving and moving weights…",
  Guardado: "Saved",
  "No se pudo guardar": "Could not save",
  "Buscando actualizaciones…": "Checking for updates…",
  "Kuali {version} está disponible.": "Kuali {version} is available.",
  "Tienes la versión más reciente.": "You have the latest version.",
  "No se pudo buscar actualizaciones.": "Could not check for updates.",
  "Descargando Kuali {version}…": "Downloading Kuali {version}…",
  "Descargando Kuali {version}: {progress}": "Downloading Kuali {version}: {progress}",
  "La actualización se instalará cuando termine la actividad actual.":
    "The update will install when the current activity finishes.",
  "Actualización lista. Kuali esperará a que termine la actividad actual.":
    "Update ready. Kuali will wait for the current activity to finish.",
  "Esperando a que termine la actividad…": "Waiting for current activity to finish…",
  "Hay una actualización de Kuali": "A Kuali update is available",
  "Versión {version} lista para instalar.": "Version {version} is ready to install.",
  "Termina la reunión o el resumen antes de reiniciar Kuali.":
    "Finish the meeting or summary before restarting Kuali.",
  "No hay una actualización pendiente.": "There is no pending update.",
  "Actualización instalada; reiniciando…": "Update installed; restarting…",
  "No se pudo instalar la actualización.": "Could not install the update.",
  "Activando seguimiento de Discord…": "Enabling Discord following…",
  "Pausando seguimiento de Discord…": "Pausing Discord following…",
  "Kuali volverá a seguirte cuando entres a una llamada":
    "Kuali will follow you again when you join a call",
  "Seguimiento de Discord pausado; puedes entrar sin que Kuali te siga":
    "Discord following paused; you can join without Kuali following you",
  "Modelo descargado": "Model downloaded",
  "Saliendo…": "Leaving…",
  "Kuali salió de la llamada y sigue esperando en Discord":
    "Kuali left the call and is still waiting on Discord",
  "Pensando…": "Thinking…",
  "El token del bot de Discord": "The Discord bot token",
  "Reunión de {platform}": "{platform} meeting",
  "Sesión de {person}": "{person}'s session",
  "{first} y {second}": "{first} and {second}",
  "{first}, {second} y {count} más": "{first}, {second}, and {count} more",
  "Escuchando · {port}": "Listening · {port}",
  "Puerto {port} no disponible": "Port {port} is unavailable",
  "Transcribiendo {count} reuniones": "Transcribing {count} meetings",
  "Lista · puerto {port}": "Ready · port {port}",
  "No disponible · {port}": "Unavailable · {port}",
  "No hay reuniones que coincidan con «{query}».": "No meetings match “{query}”.",
  "{count} resultado": "{count} result",
  "{count} resultados": "{count} results",
  "{count} {people} · Transcribiendo": "{count} {people} · Transcribing",
  "{count} seleccionada": "{count} selected",
  "{count} seleccionadas": "{count} selected",
  "Seleccionar la carpeta de # {channel}": "Select the # {channel} folder",
  "Seleccionar reunión del {title}": "Select meeting {title}",
  "{count} participante": "{count} participant",
  "{count} participantes": "{count} participants",
  "{count} intervención": "{count} utterance",
  "{count} intervenciones": "{count} utterances",
  "Escuchando a {people}…": "Listening to {people}…",
  "Escuchando. La primera frase aparecerá en cuanto haya una pausa.":
    "Listening. The first sentence will appear after a pause.",
  "No se transcribió nada en esta reunión.": "Nothing was transcribed in this meeting.",
  "Desconocido ({id})": "Unknown ({id})",
  "Borrador en vivo; puede corregirse al terminar el turno":
    "Live draft; it may be corrected when the speaking turn ends",
  "Whisper no estaba muy seguro de este fragmento": "Whisper was not very confident about this segment",
  "Pidiéndole el resumen al modelo…": "Asking the model for a summary…",
  "El resumen sale al terminar la llamada.": "The summary is generated when the call ends.",
  "Esta reunión no tiene resumen. Puedes generarlo con «Rehacer resumen».":
    "This meeting has no summary. You can generate one with “Regenerate summary”.",
  "Los resúmenes y tareas están desactivados.": "Summaries and tasks are disabled.",
  "Resumen general": "Overview",
  Decisiones: "Decisions",
  "Puntos clave": "Key points",
  "Preguntas abiertas": "Open questions",
  "Resumen generado por {provider}": "Summary generated by {provider}",
  "Las tareas aparecerán al terminar la llamada.": "Tasks will appear when the call ends.",
  "Genera el resumen para extraer las tareas de esta reunión.":
    "Generate the summary to extract tasks from this meeting.",
  Todos: "Everyone",
  "No salió ninguna tarea de esta reunión.": "No tasks were found in this meeting.",
  "Este participante": "This participant",
  "{owner} no tiene tareas asignadas en esta reunión.":
    "{owner} has no assigned tasks in this meeting.",
  "{pending}/{total} pendientes": "{pending}/{total} pending",
  "1 persona": "1 person",
  "{count} personas": "{count} people",
  "{count} coincidencias · escribe más para acotar; se muestran 75":
    "{count} matches · type more to narrow them down; showing 75",
  "{count} persona": "{count} person",
  "Desde {date}": "From {date}",
  "Hasta {date}": "Until {date}",
  "{count} pendiente": "{count} pending",
  "{count} pendientes": "{count} pending",
  "Cuando Kuali resuma una reunión, los compromisos aparecerán aquí.":
    "When Kuali summarizes a meeting, its commitments will appear here.",
  "Prueba otra persona, fecha, reunión o estado.": "Try another person, date, meeting, or status.",
  "Mostrar {count} más de {total}": "Show {count} more of {total}",
  "Marcar «{task}» como {status}": "Mark “{task}” as {status}",
  completada: "completed",
  "Paso {step} de {total}": "Step {step} of {total}",
  "Pega el token que copiaste en Discord para continuar.":
    "Paste the token you copied from Discord to continue.",
  "{label} copiada": "{label} copied",
  "No pude copiarla automáticamente. Selecciona el texto y usa ⌘ C.":
    "I could not copy it automatically. Select the text and press ⌘ C.",
  "Bot conectado. Kuali buscará a @{username} en los servidores que comparten.":
    "Bot connected. Kuali will look for @{username} in your shared servers.",
  "No se pudo conectar: {error}": "Could not connect: {error}",
  "Nueva aplicación": "New application",
  "Eliminar suscripción": "Remove subscription",
  "¿Quitar esta aplicación?": "Remove this application?",
  "Sin URL": "No URL",
  "Kuali dejará de enviarle reuniones. Esto no elimina ningún dato que la aplicación ya haya recibido.":
    "Kuali will stop sending meetings to it. This does not delete data the application has already received.",
  "Quitar suscripción": "Remove subscription",
  "Todos los servidores y canales": "All servers and channels",
  "Otro canal por ID…": "Another channel by ID…",
  "ID del servidor": "Server ID",
  "ID del canal": "Channel ID",
  "Secreto de {name}": "Secret for {name}",
  "Secreto copiado": "Secret copied",
  "No pude copiarlo automáticamente; quedó seleccionado":
    "I could not copy it automatically; it has been selected",
  "Cambiar secreto": "Change secret",
  "¿Generar un secreto nuevo?": "Generate a new secret?",
  "La aplicación rechazará los siguientes eventos hasta que actualices allí el secreto compartido.":
    "The application will reject future events until you update its shared secret.",
  "Generar secreto": "Generate secret",
  "Este secreto usa el formato anterior. Regénéralo y actualízalo en la aplicación receptora.":
    "This secret uses the previous format. Regenerate it and update it in the receiving application.",
  "Sesión local": "Local session",
  Configurado: "Configured",
  "Falta configurar": "Setup required",
  "Modelo: {model}": "Model: {model}",
  "No hay ninguno listo. Instala Claude Code, o elige una API y pega su clave.":
    "No provider is ready. Install Claude Code, or choose an API and paste its key.",
  "Automático: se usará {provider}. Elige uno para fijarlo.":
    "Automatic: {provider} will be used. Choose one to pin it.",
  "Kuali usará {provider}. Vuelve a pulsarlo para dejarlo en automático.":
    "Kuali will use {provider}. Select it again to return to automatic mode.",
  "Este proveedor todavía no está listo: sin arreglarlo, el resumen fallará al colgar.":
    "This provider is not ready yet; summaries will fail when calls end until it is fixed.",
  "Ahora mismo se usa la clave del entorno. Escribe una aquí para que mande esta.":
    "The environment key is currently in use. Enter one here to use it instead.",
  "Se guarda en el config.toml de Kuali, legible solo por tu usuario.":
    "It is stored in Kuali's config.toml and is readable only by your user.",
  "El de la herramienta…": "Tool default…",
  "según la propia herramienta": "reported by the tool itself",
  "publicados ahora mismo por {provider}": "currently published by {provider}",
  "{count} modelos {source}. Puedes escribir otro identificador si prefieres.":
    "{count} models {source}. You may enter another identifier if you prefer.",
  "Ya está descargado en {directory}.": "Already downloaded to {directory}.",
  "Sin descargar. Ocupa {size}; se guardará fuera del ejecutable.":
    "Not downloaded. It uses {size} and will be stored outside the executable.",
  "{size} aprox. · {id}": "Approx. {size} · {id}",
  "Eliminar los pesos de {model}": "Delete {model} weights",
  "Al guardar, Kuali moverá aquí los pesos existentes y descargará el modelo elegido si falta.":
    "When saved, Kuali will move existing weights here and download the selected model if missing.",
  "Predeterminada: ~/.kuali ({directory}). Los pesos se trasladan al guardar.":
    "Default: ~/.kuali ({directory}). Weights are moved when saved.",
  "Quitar {term}": "Remove {term}",
  ajustes: "settings",
  arranque: "startup",
  guía: "guide",
  historial: "history",
  "reuniones web": "web meetings",
  "seguimiento de Discord": "Discord following",
  vocabulario: "vocabulary",
  "Botón Nueva aplicación en el portal de Discord":
    "New Application button in the Discord Developer Portal",
  "Botón Restablecer token en la sección Bot de Discord":
    "Reset Token button in Discord's Bot section",
  "Pasos para copiar el usuario desde el perfil de Discord":
    "Steps to copy the username from a Discord profile",
  "Ejemplo: botón “Nueva aplicación”.": "Example: “New Application” button.",
  "Ejemplo: Bot → “Restablecer token”.": "Example: Bot → “Reset Token”.",
  "Ejemplo: abre tu perfil y pulsa el icono junto a tu usuario.":
    "Example: open your profile and select the icon beside your username.",
  ", acepta las condiciones y confirma con": ", accept the terms, and confirm with",
  ", confirma y copia el valor que muestra Discord.": ", confirm, and copy the value Discord shows.",
  ", ábrelo, pulsa": ", open it, select",
  ", no el nombre visible del perfil.": ", not the visible profile name.",
  ", pega la ruta y confirma.": ", paste the path, and confirm.",
  ". Pulsa": ". Select",
  ". En el selector de carpetas presiona": ". In the folder picker, press",
  ". Así podrás iniciar o detener una grabación desde cualquier reunión.":
    ". This lets you start or stop recording from any meeting.",
  ". Solo necesitas tocarlo si lo cambiaste en Ajustes → Integraciones.":
    ". You only need to change it if you changed it under Settings → Integrations.",
  y: "and",
  "@usuario": "@username",
  "/grabar": "/grabar or /record",
  "/resumen": "/resumen or /summary",
  "Nueva aplicación": "New Application",
  Crear: "Create",
  "Restablecer token": "Reset Token",
  "Bot → Restablecer token": "Bot → Reset Token",
  Administrador: "Administrator",
  "Añadir a un servidor": "Add to Server",
  "Modo desarrollador": "Developer mode",
  "Cargar descomprimida": "Load unpacked",
  "Firma:": "Signature:",
  "Kuali está listo para una reunión web": "Kuali is ready for a web meeting",
  "Usa la extensión desde Meet, Teams o Zoom con el puerto {port}. Discord puede configurarse aparte.":
    "Use the extension from Meet, Teams, or Zoom on port {port}. Discord can be configured separately.",
  "Kuali está desconectado": "Kuali is disconnected",
  "Abre Ajustes para revisar Discord o el receptor de reuniones web.":
    "Open Settings to check Discord or the web-meeting receiver.",
  "Esperando a que entres a una llamada": "Waiting for you to join a call",
  "Entra a un canal de voz y usa /grabar para invitar a Kuali.":
    "Join a voice channel and use /grabar or /record to invite Kuali.",
  "Kuali ya está en la llamada": "Kuali is already in the call",
  "Entrando a tu llamada…": "Joining your call…",
  "Comprobando que los pesos estén íntegros antes de abrirlos. El audio queda en espera.":
    "Checking the weights before opening them. Audio will wait in the queue.",
  "El modelo se está cargando desde su almacenamiento. El audio queda en espera y se transcribirá en cuanto esté listo.":
    "The model is loading from storage. Audio will wait in the queue and be transcribed when it is ready.",
  "Kuali está conectando el audio y preparando el modelo de transcripción.":
    "Kuali is connecting audio and preparing the transcription model.",
  "La reunión está en marcha": "The meeting is in progress",
  "Elige la reunión en el historial para seguir la transcripción en vivo.":
    "Choose the meeting from history to follow the live transcript.",
  "Kuali está procesando los últimos fragmentos que ya había capturado.":
    "Kuali is processing the final segments it already captured.",
  "Ordenando lo que se habló…": "Organizing the conversation…",
  "Kuali está preparando el resumen, las decisiones y las tareas.":
    "Kuali is preparing the summary, decisions, and tasks.",
  "Preparando Kuali…": "Preparing Kuali…",
  "Esto solo tomará un momento.": "This will only take a moment.",
  "Crea la aplicación": "Create the application",
  "Copia el token": "Copy the token",
  "Elige el contexto": "Choose the context",
  "Añade los ámbitos": "Add the scopes",
  "Concede permisos": "Grant permissions",
  "Invita y conecta": "Invite and connect",
  "Activa el modo desarrollador": "Enable Developer mode",
  "Carga la extensión": "Load the extension",
  "Fija Kuali": "Pin Kuali",
  "Haz una prueba": "Run a test",
  "Usa la sesión que ya tienes iniciada en Claude Code. Sin claves ni facturas aparte.":
    "Uses your existing Claude Code session. No separate keys or bills.",
  "Usa la sesión de Codex instalada en tu equipo.": "Uses the Codex session installed on your computer.",
  "Usa la sesión de Gemini instalada en tu equipo.": "Uses the Gemini session installed on your computer.",
  "Claude con tu propia clave. Garantiza la forma del resumen.":
    "Claude with your own key. Guarantees the summary structure.",
  "GPT con tu propia clave. Garantiza la forma del resumen.":
    "GPT with your own key. Guarantees the summary structure.",
  "Gemini con tu propia clave.": "Gemini with your own key.",
  "Cualquier servidor que hable como OpenAI: Ollama y LM Studio en tu equipo, OpenRouter, Groq, Together...":
    "Any OpenAI-compatible server: Ollama and LM Studio on your computer, OpenRouter, Groq, Together...",
  "Elige uno de sus modelos.": "Choose one of its models.",
  "Instala Claude Code e inicia sesión con «claude».": "Install Claude Code and sign in with “claude”.",
  "Instala Codex CLI e inicia sesión con «codex».": "Install Codex CLI and sign in with “codex”.",
  "Instala Gemini CLI e inicia sesión con «gemini».": "Install Gemini CLI and sign in with “gemini”.",
  "Pega una clave de console.anthropic.com.": "Paste a key from console.anthropic.com.",
  "Pega una clave de platform.openai.com.": "Paste a key from platform.openai.com.",
  "Pega una clave de aistudio.google.com.": "Paste a key from aistudio.google.com.",
  "Escribe la dirección del servidor y el nombre del modelo.":
    "Enter the server address and model name.",
  "Sonnet — recomendado para resumir": "Sonnet — recommended for summaries",
  "Opus — más caro, para reuniones enrevesadas": "Opus — more expensive, for complex meetings",
  "Haiku — el más rápido": "Haiku — fastest",
  "Claude Opus 5 — la mejor calidad": "Claude Opus 5 — best quality",
  "Claude Sonnet 5 — equilibrado": "Claude Sonnet 5 — balanced",
  "Claude Haiku 4.5 — el más barato": "Claude Haiku 4.5 — cheapest",
  "Tiny — el más rápido, calidad justa": "Tiny — fastest, basic quality",
  "Base — rápido, útil para pruebas": "Base — fast, useful for testing",
  "Small — equilibrio decente": "Small — decent balance",
  "Medium — buena calidad, más lento": "Medium — good quality, slower",
  "Large v3 Turbo — alta calidad, rápido": "Large v3 Turbo — high quality, fast",
  "Large v3 Turbo Q5 — recomendado: rápido y eficiente":
    "Large v3 Turbo Q5 — recommended: fast and efficient",
  "Large v3 — máxima precisión, más lento y mayor uso de memoria":
    "Large v3 — highest accuracy, slower and higher memory use",
  "Large v3 Q5 — mayor precisión, más memoria":
    "Large v3 Q5 — higher accuracy, higher memory use",
  "Large v3 Turbo LatAm — español latino, F16": "Large v3 Turbo LatAm — Latin American Spanish, F16",
  "Large v3 Turbo LatAm Q5 — español latino, ligero":
    "Large v3 Turbo LatAm Q5 — Latin American Spanish, lightweight",
  "Eliminar carpeta": "Delete folder",
  "¿Eliminar esta carpeta completa?": "Delete this entire folder?",
  "Se borrarán todas las reuniones, transcripciones y resúmenes guardados de esta carpeta{visible}. Esta acción no se puede deshacer.":
    "All saved meetings, transcripts, and summaries in this folder will be deleted{visible}. This cannot be undone.",
  " ({count} visibles ahora)": " ({count} currently visible)",
  "Eliminar selección": "Delete selection",
  "¿Eliminar {count} reunión?": "Delete {count} meeting?",
  "¿Eliminar {count} reuniones?": "Delete {count} meetings?",
  "Se borrarán sus transcripciones y resúmenes. Esta acción no se puede deshacer.":
    "Their transcripts and summaries will be deleted. This cannot be undone.",
  "Eliminar reunión": "Delete meeting",
  "Eliminar {count} reuniones": "Delete {count} meetings",
  "¿Eliminar esta reunión?": "Delete this meeting?",
  "Se borrarán la transcripción, el resumen y las tareas de esta reunión. Esta acción no se puede deshacer.":
    "This meeting's transcript, summary, and tasks will be deleted. This cannot be undone.",
  "Salir de la llamada": "Leave call",
  "¿Sacar a Kuali de esta llamada?": "Remove Kuali from this call?",
  "Se cerrará esta grabación y se preparará su resumen. Las demás reuniones continuarán grabándose.":
    "This recording will end and its summary will be prepared. Other meetings will continue recording.",
  llamada: "call",
  " Es el modelo elegido actualmente, así que Kuali tendrá que descargarlo otra vez o usar otro antes de la próxima transcripción.":
    " It is the currently selected model, so Kuali will have to download it again or use another one before the next transcription.",
  "Eliminar pesos": "Delete weights",
  "¿Eliminar este modelo?": "Delete this model?",
  "Liberará aproximadamente {size} de {directory}. No eliminará Whisper, Silero ni los demás modelos.{selectedWarning} Esta acción no se puede deshacer.":
    "This will free approximately {size} from {directory}. It will not remove Whisper, Silero, or other models.{selectedWarning} This cannot be undone.",
  "{size} liberados": "{size} freed",
  "El modelo ya no estaba en disco": "The model was no longer on disk",
  "{count} reunión eliminada": "{count} meeting deleted",
  "{count} reuniones eliminadas": "{count} meetings deleted",
  "…y {count} más": "…and {count} more",
  biblioteca: "library",
});

/** Spanish is the source language; every other one maps its strings. */
const TRANSLATIONS = Object.freeze({ en: ENGLISH_TRANSLATIONS, ru: RUSSIAN_TRANSLATIONS });
const INTERFACE_LANGUAGES = Object.freeze(["es", "en", "ru"]);

let preference = "auto";
let language = resolveLanguage(preference);
const originalText = new WeakMap();
const originalAttributes = new WeakMap();

function normalizedLocale(locale) {
  return String(locale || "").trim().replaceAll("_", "-").toLowerCase();
}

export function detectLanguage(languages = []) {
  const primary = languages.find((entry) => String(entry || "").trim());
  const code = normalizedLocale(primary).split("-")[0];
  return INTERFACE_LANGUAGES.includes(code) ? code : "en";
}

export function resolveLanguage(value, languages = browserLanguages()) {
  const normalized = String(value || "auto").trim().toLowerCase();
  if (INTERFACE_LANGUAGES.includes(normalized)) return normalized;
  return detectLanguage(languages);
}

function browserLanguages() {
  if (typeof navigator === "undefined") return ["en"];
  if (Array.isArray(navigator.languages) && navigator.languages.length) return navigator.languages;
  return [navigator.language];
}

function interpolate(value, variables) {
  return value.replaceAll(/\{([a-zA-Z0-9_]+)\}/g, (_, key) => String(variables[key] ?? `{${key}}`));
}

/**
 * A string in the current language, or `undefined` when it has none. Missing
 * Russian strings fall back to English. A plural entry maps `Intl.PluralRules`
 * categories to text, because Russian needs more forms than Spanish.
 */
function lookup(spanish, variables = {}) {
  if (language === "es") return spanish;
  const value = TRANSLATIONS[language][spanish] ?? ENGLISH_TRANSLATIONS[spanish];
  if (value === undefined || typeof value === "string") return value;
  // Counts may arrive formatted for display, such as `1 000` in Russian.
  const amount = Number(String(variables.count ?? variables.n).replace(/\s/g, ""));
  return value[new Intl.PluralRules(language).select(amount)] ?? value.other;
}

export function t(spanish, variables = {}) {
  return interpolate(lookup(spanish, variables) ?? spanish, variables);
}

export function currentLanguage() {
  return language;
}

export function currentLocale() {
  return language;
}

export function languagePreference() {
  return preference;
}

function normalizedText(value) {
  return value.replaceAll(/\s+/g, " ").trim();
}

function translateTextNode(node) {
  const parent = node.parentElement;
  if (!parent || parent.closest("[data-i18n-skip], [translate='no'], script, style")) return;
  if (!originalText.has(node)) originalText.set(node, node.nodeValue ?? "");
  const source = originalText.get(node);
  const key = normalizedText(source);
  if (!key) return;
  const value = lookup(key);
  if (!value) return;
  const leading = source.match(/^\s*/)?.[0] ?? "";
  const trailing = source.match(/\s*$/)?.[0] ?? "";
  node.nodeValue = `${leading}${value}${trailing}`;
}

function translateAttributes(element) {
  const names = ["aria-label", "placeholder", "title"];
  if (!originalAttributes.has(element)) originalAttributes.set(element, new Map());
  const originals = originalAttributes.get(element);
  for (const name of names) {
    if (!element.hasAttribute(name)) continue;
    if (!originals.has(name)) originals.set(name, element.getAttribute(name));
    const source = originals.get(name);
    element.setAttribute(name, lookup(source) ?? source);
  }
}

export function localizeStaticDocument(root = document) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = language;
  const elements = root instanceof Element ? [root, ...root.querySelectorAll("*")] : root.querySelectorAll("*");
  for (const element of elements) translateAttributes(element);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) translateTextNode(walker.currentNode);
}

export function setLanguagePreference(value, { notify = true } = {}) {
  preference = INTERFACE_LANGUAGES.includes(value) ? value : "auto";
  const next = resolveLanguage(preference);
  const changed = next !== language;
  language = next;
  if (typeof document !== "undefined") localizeStaticDocument();
  if (notify && changed && typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("kuali:languagechange", { detail: { language } }));
  }
  return language;
}

if (typeof document !== "undefined") localizeStaticDocument();
