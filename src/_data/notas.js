// Notas de versión de espacio (/notas-de-version/): los anuncios de cada
// versión, del más nuevo al más antiguo. Antes se mandaban por WhatsApp.
//
// Para sumar una versión, agrégala arriba de su serie con `version`, `fecha`
// (AAAA-MM-DD) y sus `cambios`. Cada cambio es `c(app, texto)`; `app` puede ir
// vacío. Con `ojo = true` se marca como algo que conviene leer antes de actualizar.
//
// Las fechas salen del CHANGELOG de espacio y de las publicaciones del feed.
//
// Los reportes de en qué está la cooperativa no van aquí: son entradas del
// blog con `categoria: Reporte`.
const c = (app, texto, ojo = false) => ({ app, texto, ojo });

module.exports = [
  {
    id: "3",
    titulo: "espacio, versión 3",
    abierta: false,
    intro:
      "Estamos trabajando en la versión 3 de espacio. Para llegar a una versión estable, publicamos betas que puedes probar. La versión 2 ya no recibe cambios: todo lo nuevo y los arreglos llegan por la beta.",
    versiones: [
      {
        version: "3.0.0-beta.22",
        fecha: "2026-12-22",
        cambios: [
          c("", "Actualiza a esta versión: las anteriores sobrecargaban el servidor de los Pods con sus avisos en vivo y lo hacían caer. Ahora espacio revisa cada cierto tiempo: los mensajes nuevos pueden tardar hasta 5 minutos en avisar (con el chat abierto, unos 20 segundos), y los cambios que haces desde otro computador, unos 2 minutos.", true),
          c("Escribir", "Fórmulas en LaTeX: escríbelas entre $$ y $$ o con el botón ∑, que muestra una vista previa. Haz clic en una fórmula para cambiarla. Al exportar a Word salen como texto LaTeX."),
          c("Escribir", "Elige la tipografía de la hoja, entre las incluidas y las que tengas instaladas en tu computador."),
          c("Escribir", "El documento se ve en páginas tamaño carta, en vez de una sola tira larga."),
          c("Encuestador", "Ya no avisa en el momento si otra persona cambia la encuesta que tienes abierta. Al guardar, los cambios de ambas se siguen juntando."),
        ],
      },
      {
        version: "3.0.0-beta.21",
        fecha: "2026-12-21",
        cambios: [
          c("Archivos", "«Buscar en tu pod» en la barra: busca en los nombres de todo el pod y en el texto de los documentos de Documentos/, sin importar tildes ni mayúsculas, y resalta lo encontrado. Cada app que use el buscador ve solo lo que puede leer."),
          c("Archivos", "El clic derecho sobre cualquier archivo o carpeta muestra todas sus acciones (abrir, descargar, favoritos, compartir, renombrar, borrar), y cada fila tiene un botón «…» con el mismo menú. Quitar metadatos pasa al submenú Utilidades."),
          c("Cuaderno", "Cuaderno llega al catálogo: un diario por día y páginas sueltas con tareas y textos, en Documentos/Cuaderno/."),
          c("Cuaderno", "El asistente lista, lee, busca por texto o #etiqueta, anota y marca tareas, en días y en páginas sueltas."),
          c("", "Las mini-apps del catálogo pueden pedir cámara y micrófono, siempre con tu acuerdo."),
        ],
      },
      {
        version: "3.0.0-beta.20",
        fecha: "2026-12-16",
        cambios: [
          c("Archivos", "Clic derecho sobre una imagen de tu Pod para quitarle los metadatos (ubicación GPS, fechas, números de serie, autoría), reemplazando el original o dejando al lado una copia «(sin metadatos)». JPEG, PNG y WebP sin recomprimir; también TIFF, HEIC y RAW basados en TIFF. Los CR3 y RAF, todavía no."),
        ],
      },
      {
        version: "3.0.0-beta.19",
        fecha: "2026-12-16",
        cambios: [
          c("Escribir", "«Cualquiera con el enlace puede verlo» en Compartir: el documento se ve con formato en visor.tecnocooperativa.cl, sin instalar espacio."),
          c("Diagramador", "Compartir con un enlace público: el diagrama se ve en visor.tecnocooperativa.cl y se actualiza cada vez que lo guardas."),
          c("Diagramador", "Cambia el tipo de un elemento, mueve una selección a otra capa, reordena las capas, y elige los lados de una flecha o inviértela. El asistente también trabaja con capas, la plantilla de cartografía y el sentido de las flechas."),
          c("Diagramador", "Los elementos ya no desaparecen al arrastrarlos, el SVG exportado lleva el texto de las flechas y los estilos de cada forma, no se agregan ni pegan elementos en capas ocultas o bloqueadas, y el texto se deshace de a una edición."),
          c("Trenzador", "Los acontecimientos de la línea de tiempo admiten precisión de año, década y siglo, y un carril para separarlos (por ejemplo, por fuente)."),
          c("Trenzador", "El asistente lee, agrega, edita y elimina eventos de la línea de tiempo, cada uno con la fecha como aparece en la fuente y los pasajes o fuentes que lo respaldan."),
          c("Trenzador", "Abrir una unidad desde la Bóveda ya no deja una copia a medias si la bajada se corta: se reintenta, y el error dice qué archivo falló. Sin cambios, ya no sube la unidad cada pocos segundos."),
        ],
      },
      {
        version: "3.0.0-beta.18",
        fecha: "2026-12-12",
        cambios: [
          c("", "La beta.17 no se publicó: sus cambios llegan con esta."),
          c("Trenzador", "Las relaciones entre fuentes pasan a llamarse nudos, y la red muestra nudos, tramas y memos. Se pueden eliminar varios nudos de una vez."),
          c("Trenzador", "La red agrupa las fuentes en hebras, y la línea de tiempo reconstruye temporalidades con acontecimientos, preguntas por aclarar y su fundamentación en fuentes y pasajes. Una trama propone fuentes candidatas desde la red, que revisas en el lector y aceptas o descartas."),
          c("Trenzador", "Piezas en Markdown que invocan tramas, hallazgos y otras piezas, y citan las fuentes en APA."),
          c("Trenzador", "Cada unidad declara sus tipos de fuente, con el código de su identificador y los datos de su ficha. Hay dos configuraciones de partida, trabajo de campo e investigación documental, en Corpus › Configuración. Participantes y diagramas también pueden ser fuentes."),
          c("Trenzador", "Agrega varias fuentes a la vez, desde la última carpeta o arrastrando archivos sobre la ventana, y revísalas antes. Si el nombre del archivo trae un identificador (DDC-010.pages), se usa."),
          c("Trenzador", "Lee los PDF sobre el original, con una columna de fuentes con buscador. Los PDF convertidos a Markdown marcan cada página y las citas se ubican por página («p. 12»)."),
          c("Trenzador", "Los paneles cambian de ancho arrastrando su borde. En Codificación, los pasajes se editan en tarjetas, y la ficha de una trama se lee como un texto."),
          c("Trenzador", "Claude puede trabajar sobre un corpus: buscar, editar fuentes, tipos, códigos y pasajes, fusionar y agrupar códigos, editar tramas, renombrar fuentes en bloque y limpiar relaciones. Además, se entera de inmediato cuando cambian las herramientas de espacio."),
          c("Escribir", "Comparte un documento con otras personas: lo editan y, al guardar, cada una ve lo que guardaron las demás."),
          c("Encuestador", "Edita una encuesta entre varias personas. Cada encuesta publicada tiene código corto, enlace y QR, y puede abrirse a cualquiera con el código, con respuestas siempre anónimas."),
          c("Diagramador", "Las flechas pueden llevar un texto corto."),
          c("Archivos", "En desarrollo: borrar manda a la papelera del Pod, con «Deshacer», y las carpetas se descargan como ZIP."),
          c("", "Trenzador y Diagramador ya no capturan ⌘S ni la barra espaciadora cuando hay otra app delante. Compartir funciona aunque el permiso venga de una carpeta superior, y la vista ya no se queda en «Cargando…» si falla."),
        ],
      },
      {
        version: "3.0.0-beta.16",
        fecha: "2026-12-02",
        cambios: [
          c("Diagramador", "Plantilla «Cartografía institucional», con una paleta de espacios y capas que se ocultan o bloquean. Los diagramas existentes pasan a una capa General sin perder nada."),
          c("Diagramador", "Exporta SVG y JSON editable, e importa copias sin pisar el original. Trae menús contextuales, atajos y tutoriales básicos."),
          c("Diagramador", "Selección múltiple, copiar y pegar, duplicar, alinear, distribuir y ordenar."),
          c("Diagramador", "Más espacio para el lienzo: la lista de diagramas pasa a un menú «Diagramas» en la barra superior y el inspector se oculta con ⌘\\. Los textos sobre las formas se leen con contraste suficiente."),
          c("", "Las mini-apps del catálogo de la cooperativa pueden conversar con la IA cooperativa a través de espacio. Antes del primer envío, espacio te pide acuerdo y te dice a dónde va el texto. La mini-app no gana acceso a internet ni a más carpetas de tu Pod, y tiene topes de mensajes y de pedidos."),
        ],
      },
      {
        version: "3.0.0-beta.15",
        fecha: "2026-12-02",
        cambios: [
          c("", "Abre una app en su propia ventana: clic derecho en su pestaña › «Abrir en ventana nueva»."),
          c("", "Temas nuevos de espacio, oscuro y claro, con una tipografía unificada."),
          c("Trenzador", "Guarda las unidades hermenéuticas en la Bóveda de tu Pod. La unidad sigue siendo una copia de trabajo en tu computador, y la réplica cifrada es la de referencia. Antes de subir, se compara con la del Pod para no pisar cambios hechos desde otro computador."),
          c("Trenzador", "Menú de proceso vertical a la izquierda, que se pliega a una franja de iconos, con las vistas en el orden del trabajo: Corpus → Análisis → Visualizaciones. Abre directo la última unidad, sin pantalla de entrada."),
          c("Trenzador", "Responde más rápido al escribir y al moverse por la red. ⌘S guarda lo que tengas entre manos en la vista activa."),
          c("Trenzador", "Propiedades, los detalles de una relación y el menú lateral vuelven a desplazarse, y el menú de un pasaje del Libro de códigos ya no apunta a otro pasaje."),
          c("", "Los pedidos a la IA de la cooperativa (IA, Generativa y la revisión de datos sensibles de Trenzador) van firmados con tu sesión. Sin sesión no se envía nada y espacio te pide entrar.", true),
        ],
      },
      {
        version: "3.0.0-beta.14",
        fecha: "2026-11-30",
        cambios: [
          c("Archivos", "Bóveda: una carpeta del Pod (Boveda/) cuyo contenido se cifra en tu computador antes de subir. El servidor guarda los archivos, pero no puede leerlos. Se activa en Configuración › Bóveda, que te entrega un código de recuperación para abrirla en otro computador: guárdalo bien."),
          c("Archivos", "La Bóveda se usa como cualquier carpeta: subir, abrir, descargar y ver videos, incluso adelantándolos. Por ahora no se comparte ni se sincroniza, y las apps web y los asistentes no la ven."),
          c("Archivos", "Encuentra de nuevo tu buzón de Correo con la identidad en id.tecnocooperativa.cl."),
          c("Trenzador", "Anonimización asistida: busca en tu computador correos, teléfonos y RUT y, si lo aceptas, le pide a la IA de la cooperativa que proponga nombres, cargos y lugares. Tú decides cada reemplazo: en una aparición, en la fuente o en toda la unidad. La clave de seudónimos queda en un área privada que no se exporta."),
          c("Trenzador", "Exporta la copia fiel o la anonimizada de una fuente, a tu computador o al Pod, y abre después su ubicación en Archivos."),
          c("Trenzador", "Fotografías: marca zonas de una imagen y codifica cada recorte como un pasaje, sin tocar el original. En macOS también lee documentos de Pages."),
          c("Trenzador", "Línea de tiempo: los pasajes pueden servir de evidencia de acontecimientos, reunir versiones de varias fuentes y ordenarse en una secuencia, con fechas exactas, aproximadas o imprecisas."),
          c("Trenzador", "El Libro de códigos muestra en cuántas fuentes aparece cada código, la red guarda la posición de los nodos y se exporta como SVG, y los cabos sueltos son una lista de tareas. Suma tutoriales y una ventana con los atajos de teclado."),
          c("Diagramador", "Claude u otro asistente (desde Asistentes) puede listar, leer, crear y editar diagramas, y la vista se actualiza cuando lo hace. Usa los mismos colores y medidas que el resto de espacio."),
          c("Notas", "espacio guarda en tu computador una copia de tus documentos de texto y la mantiene al día con los cambios del Pod, sin recargar. Las búsquedas usan esa copia."),
          c("", "Los títulos largos del Epígrafe se cortan con «…» y ya no pisan la columna vecina."),
        ],
      },
      {
        version: "3.0.0-beta.13",
        fecha: "2026-11-25",
        cambios: [
          c("Encuestador", "Pasos, además de secciones: un paso parte una página nueva, y quien responde ve un paso a la vez, con su avance («Paso 2 de 3»). La vista previa también va por pasos."),
          c("", "Asistentes, en Configuración: deja que Claude (u otro cliente compatible con MCP) use Notas, Escribir, Por Hacer, Calendario, Encuestador, Presentaciones y Trenzador con tu sesión. Viene apagado, y tú eliges qué aplicaciones se exponen."),
        ],
      },
      {
        version: "3.0.0-beta.12",
        fecha: "2026-11-25",
        cambios: [
          c("Correo", "App nueva para recibir lo que llega a las direcciones de la cooperativa, como correo@tecnocooperativa.cl. Al activar la casilla, la cooperativa puede dejar los mensajes en tu Pod, sin poder leer ni borrar lo que ya tienes. Muestra remitente, asunto, texto y adjuntos, y guarda el original para abrirlo con cualquier programa de correo."),
          c("Encuestador", "Ya no se cae al crear una encuesta nueva."),
          c("Encuestador", "Se ve bien de nuevo: las tarjetas ya no se montan unas sobre otras y los botones muestran su texto con el tema oscuro."),
          c("", "Se inicia sesión en el servidor nuevo de la cooperativa, pods.tecnocooperativa.cl. Para compartir, mandar mensajes y avisar basta el nombre del socio, como antes. Las cuentas del servidor anterior ya no reciben avisos ni mensajes: tienes que entrar con tu cuenta nueva.", true),
          c("", "Archivador, Notas, Por Hacer, Encuestador y los enlaces públicos de Árbol se abren desde tecnocooperativa.cl, igual que Música y Audioteca. Mientras esos sitios terminan de mudarse, puede que alguna muestre un error de conexión.", true),
        ],
      },
      {
        version: "3.0.0-beta.11",
        fecha: "2026-11-24",
        cambios: [
          c("Encuestador", "Secciones entre las preguntas, con título y una explicación, para agrupar las preguntas de un mismo tema. Se pueden reordenar."),
          c("Encuestador", "Importa una encuesta desde un archivo JSON. Se abre como borrador, para que la revises antes de publicarla."),
          c("Encuestador", "Las alternativas nuevas ya no traen «Opción 1» escrito: es solo una pista que desaparece al escribir."),
          c("Encuestador", "Guardar un borrador ya no exige la encuesta completa, y avisa cuando guardas y cuando publicas."),
        ],
      },
      {
        version: "3.0.0-beta.10",
        fecha: "2026-11-23",
        cambios: [
          c("Presentaciones", "Al presentar, el puntero aparece al mover el mouse y se esconde tras dos segundos quieto, también en pantalla completa y en la segunda pantalla."),
        ],
      },
      {
        version: "3.0.0-beta.9",
        fecha: "2026-11-23",
        cambios: [
          c("Presentaciones", "App nueva para armar diapositivas con plantillas (portada, viñetas, imagen y sección) y notas para quien presenta. Con un proyector o una segunda pantalla, ahí se ve la diapositiva, y en espacio las notas, la siguiente y un cronómetro."),
          c("Presentaciones", "Se guardan solas en el equipo y van al Pod con «Guardar en el Pod» o ⌘S. Si el Pod se cae, se siguen abriendo, editando y presentando."),
          c("IA", "App nueva que conversa con el modelo de lenguaje del PC de la cooperativa. Tiene un chat y tareas listas: resumir, reescribir más claro, lluvia de ideas y traducir al inglés. Si el PC está durmiendo, avisa mientras despierta. Las conversaciones no se guardan."),
          c("Archivos", "Muestra la hora de la última modificación, no solo el día."),
          c("Inicio", "El estado de la cooperativa muestra las máquinas (en línea, durmiendo o sin respuesta), cuántos servicios corren y la energía que miden los enchufes."),
          c("Música", "Se abre en musica.tecnocooperativa.cl. Las direcciones públicas de cada proyecto cambian de dominio.", true),
        ],
      },
      {
        version: "3.0.0-beta.8",
        fecha: "2026-11-22",
        cambios: [
          c("", "La API de la cooperativa pasa a api.tecnocooperativa.cl (estado de la cooperativa, Estudio, Árbol y Encuestador)."),
        ],
      },
      {
        version: "3.0.0-beta.7",
        fecha: "2026-11-13",
        cambios: [
          c("Audioteca", "Se abre en audioteca.tecnocooperativa.cl. La posición y las piezas marcadas como escuchadas empiezan de cero.", true),
        ],
      },
      {
        version: "3.0.0-beta.6",
        fecha: "2026-11-13",
        cambios: [
          c("Estudio", "Las piezas de una serie se numeran solas y se reordenan con ↑↓, y la audioteca las muestra en ese orden."),
          c("Estudio", "Enlaza la audioteca en su dominio nuevo."),
        ],
      },
      {
        version: "3.0.0-beta.5",
        fecha: "2026-11-13",
        cambios: [
          c("", "El parlante de la pestaña marca solo la app que suena y ya no parpadea, lo que cargaba el procesador."),
          c("Estudio", "El formulario de una pieza ya no borra lo que escribes cuando termina de subir el audio, y avisa de cambios sin guardar solo cuando los hay."),
          c("", "Las apps pueden descargar archivos, por ejemplo «Descargar JSON»."),
        ],
      },
      {
        version: "3.0.0-beta.4",
        fecha: "2026-11-12",
        cambios: [c("", "Cambia el sitio donde espacio busca las actualizaciones, ahora tecnocooperativa.cl.")],
      },
      {
        version: "3.0.0-beta.3",
        fecha: "2026-11-12",
        cambios: [c("Estudio", "Audioteca por proyectos, fecha de estreno, audios grandes y etiquetas (igual que en 2.9).")],
      },
      {
        version: "3.0.0-beta.2",
        fecha: "2026-11-12",
        cambios: [c("Cuenta", "Muestra el consumo eléctrico del mes de la cooperativa, día a día (igual que en 2.8).")],
      },
      {
        version: "3.0.0-beta.1",
        fecha: "2026-11-10",
        cambios: [
          c("Navegador", "Bloqueo de anuncios y rastreadores de terceros, activado por defecto. El escudo de la barra muestra cuántos se cortaron, y permite apagarlo o no bloquear en un sitio."),
          c("Navegador", "También ataja los anuncios de YouTube, quitándolos del reproductor y saltando los que se cuelen."),
          c("Navegador", "La barra de dirección sugiere páginas de tus favoritos y de tu historial mientras escribes (↑↓ para elegir, Intro para abrir)."),
          c("Navegador", "Las páginas ya no pueden acceder a tu pod, tus mensajes ni los avisos de espacio."),
          c("", "«Reducir movimiento» en Configuración › General y en el centro de control: detiene el fondo animado y las animaciones. Sigue el ajuste del sistema mientras no lo cambies."),
          c("Inicio", "«Lo que has hecho» ahora mira también los últimos 3 días, 7 días o el último mes. Cada app declara qué cuenta como «hecho»."),
          c("Estudio", "Escuchas de lo publicado en cada proyecto, obra, pista, serie y pieza."),
          c("", "Los colores de Inicio pasan a todas las apps, y siguen el tema que elijas."),
          c("", "Navegador, Calendario, Archivos y Escribir comparten ahora la misma estructura visual."),
          c("Mensajes", "Por ahora solo entre socios de la cooperativa."),
          c("", "Mejoras de accesibilidad para lectores de pantalla y teclado."),
          c("", "Mensajes y el Navegador guardan sus cambios con más cuidado, sin pérdidas ni lentitud."),
          c("", "Se quita el dock. Las apps se abren desde «Capacidades» en Inicio, con el buscador (⌘P) o desde las pestañas de la barra.", true),
        ],
      },
    ],
  },
  {
    id: "2",
    titulo: "espacio, versión 2",
    abierta: false,
    versiones: [
      {
        version: "2.10",
        fecha: "2026-11-22",
        cambios: [
          c("Trenzador", "Llega a la versión estable, con fuentes vivas, red del corpus, codificación sobre el documento, libro de códigos y tramas para cristalizar hallazgos."),
          c("Trenzador", "Guarda con ⌘S, exporta cada fuente a tu computador o al Pod, y la abre directo en Archivos."),
          c("Trenzador", "«Cabos sueltos» para anotar los próximos pasos de cada trama, como búsquedas, contactos o fuentes por revisar."),
          c("Trenzador", "Tutorial «De un tema a una trama analítica», con el flujo completo probado en corpus reales."),
          c("", "La API de la cooperativa pasa a api.tecnocooperativa.cl."),
        ],
      },
      {
        version: "2.9.2",
        fecha: "2026-11-13",
        cambios: [c("Estudio", "Enlaza la audioteca en audioteca.tecnocooperativa.cl.")],
      },
      {
        version: "2.9.1",
        fecha: "2026-11-12",
        cambios: [c("", "Cambia el sitio donde espacio busca las actualizaciones: ahora es tecnocooperativa.cl.")],
      },
      {
        version: "2.9",
        fecha: "2026-11-12",
        cambios: [
          c("Estudio", "Escuchas de lo que publicas (total, últimos 30 y 7 días y un gráfico por día), contadas de forma anónima."),
          c("Estudio", "La audioteca se organiza en proyectos (tú, un programa, una radio) que agrupan series y piezas."),
          c("Estudio", "Fecha de estreno, para que la pieza se publique ese día."),
          c("Estudio", "Los audios grandes se pueden comprimir, o puedes usar uno que ya subiste con Archivos."),
          c("Estudio", "Las piezas se ordenan con etiquetas, y te sugiere las que ya usas."),
          c("Estudio", "Una subida cortada a medias ya no se pierde ni queda como terminada."),
        ],
      },
      {
        version: "2.8",
        fecha: "2026-11-12",
        cambios: [c("Cuenta", "Muestra el consumo eléctrico del mes de la cooperativa, día a día.")],
      },
      {
        version: "2.6",
        fecha: "2026-11-09",
        cambios: [
          c("Trenzador", "Importa DOCX y PDF con texto. Si una fuente cambia, las citas se reubican solas y las dudosas quedan para que las revises."),
          c("Trenzador", "Búsqueda dentro de la fuente (⌘F) y tutoriales para partir."),
        ],
      },
      {
        version: "2.5",
        fecha: "2026-11-08",
        cambios: [
          c("Trenzador", "App nueva, para trabajar corpus etnográficos. Reúnes fuentes en un «maletín» portátil, las relacionas en una red, las lees y las codificas con un libro de códigos."),
        ],
      },
      {
        version: "2.4",
        fecha: "2026-11-04",
        cambios: [
          c("Inicio", "Nuevo: un saludo, tus documentos recientes, cuánto ocupas de tu plan y el estado de la cooperativa."),
          c("", "Tema claro, oscuro o el del sistema, y alto contraste, desde el nuevo centro de control en la barra de arriba (o con ⌘,)."),
        ],
      },
      {
        version: "2.3",
        fecha: "2026-11-04",
        cambios: [c("Diagramador", "Convierte un libro de Hojas en un diagrama de sus tablas, o una nota de Escribir en un mapa de sus enlaces.")],
      },
      {
        version: "2.2",
        fecha: "2026-11-01",
        cambios: [
          c("", "El dock puede ir abajo o a un costado, y sus iconos se ordenan arrastrándolos."),
          c("", "Sin sesión, el menú de usuario ofrece «Iniciar sesión» directamente."),
          c("Diagramador", "Paleta BPMN básica."),
        ],
      },
      {
        version: "2.1",
        fecha: "2026-11-01",
        cambios: [
          c("Diagramador", "Notas adhesivas y más formas (rombo, hexágono, estrella, flecha, globo de diálogo y otras)."),
          c("Diagramador", "Doble clic para escribir en una caja, y conexiones arrastrando los puntos amarillos."),
          c("Diagramador", "Ajuste a la grilla, y redimensionar desde cualquier borde."),
        ],
      },
      {
        version: "2.0",
        fecha: "2026-11-01",
        cambios: [
          c("Diagramador", "App nueva: un lienzo para ordenar ideas con texto, formas y conexiones."),
          c("Escribir", "Varios documentos abiertos a la vez, cada uno en su pestaña. Al volver, quedan como los dejaste."),
          c("Escribir", "Resaltar texto con ⇧⌘H."),
          c("Escribir", "Citar desde Archivador o Zotero, con bibliografía automática en APA, Chicago, MLA o Harvard."),
          c("Hojas", "Tablero, que resume una tabla en un gráfico de barras o de línea."),
          c("", "Buscador de apps con ⌘P. Ojo: en Escribir, imprimir pasa a ⇧⌘P."),
          c("", "El dock muestra todas tus apps y se puede ocultar."),
          c("Hojas", "Los libros guardados desde esta versión no se abren en versiones anteriores, así que actualiza en todos tus equipos.", true),
        ],
      },
    ],
  },
  {
    id: "1",
    titulo: "espacio, versión 1",
    abierta: false,
    versiones: [
      {
        version: "1.16",
        fecha: "2026-10-27",
        cambios: [
          c("Escribir", "Notas al pie con el botón «Nota¹», que se numeran solas."),
          c("Escribir", "Exportar a Word (.docx), con notas al pie reales de Word."),
          c("Escribir", "Abrir otro documento con ⌘O, y el documento ocupa todo el ancho."),
          c("Archivos", "Crear un archivo vacío con el nombre que quieras."),
        ],
      },
      {
        version: "1.15",
        fecha: "2026-10-22",
        cambios: [
          c("Archivos", "El visor abre audio, video, fotos RAW, HEIC, TIFF, PDF y documentos de oficina. Con ↑↓ recorres la carpeta, y «Ampliar» lo lleva a todo el ancho."),
          c("Hojas", "Puede tomar datos CSV o JSON de cualquier parte de tu pod."),
          c("", "Mejor contraste en ambos temas, y lo que tiene el foco del teclado siempre se ve."),
        ],
      },
      {
        version: "1.14",
        fecha: "2026-10-22",
        resumen: "Mac Intel y un icono nuevo, a solicitud de Tomi.",
        cambios: [
          c("", "espacio ya funciona en Mac con procesador Intel."),
          c("", "Icono nuevo: la «e» sobre fondo amarillo."),
        ],
      },
      {
        version: "1.13.2",
        fecha: "2026-10-22",
        cambios: [
          c("", "Con espacio abierto mucho rato, o después de dormir el computador, a veces fallaba al guardar o subir archivos. Ahora la sesión se renueva sola."),
        ],
      },
      {
        version: "1.13",
        fecha: "2026-10-20",
        cambios: [
          c("Encuestador", "App nueva. Crea encuestas con preguntas de texto, números, fechas y alternativas."),
          c("Encuestador", "Publícalas con un enlace y mira las respuestas desde espacio en formato CSV."),
          c("Encuestador", "Todo queda en tu pod, y quien responde no puede ver las respuestas de otros."),
          c("Encuestador", "Puedes despublicar una encuesta, o eliminarla completamente."),
        ],
      },
      {
        version: "1.12",
        fecha: "2026-10-20",
        resumen: "Escribir, más simple.",
        cambios: [
          c("Escribir", "Ahora tiene una sola vista, la hoja con formato. Ya no hay que elegir entre Escribir, Dividido y Leer, ni lidiar con Markdown."),
          c("Escribir", "Guarda automáticamente mientras escribes. Si algo falla, lo escrito no se pierde."),
          c("Escribir", "Nuevo interruptor para elegir letra con serife o sin serife."),
          c("Escribir", "Para renombrar un documento, haz clic en su título."),
        ],
      },
      {
        version: "1.11",
        fecha: "2026-10-20",
        resumen: "Llega la Audioteca, una idea original de Raúl Zuleta.",
        cambios: [
          c(
            "Audioteca",
            "Un lugar para publicar audios hechos por nosotros: charlas, crónicas, clases, relatos, lo que quieran compartir, para escuchar en la micro, en el camino o en casa. Es una idea inicial, así que va a tener actualizaciones pronto."
          ),
          c("Audioteca", "Para escuchar: audioteca.tecnocooperativa.cl."),
          c("Audioteca", "Para publicar: abre la aplicación Estudio en espacio, entra a la sección Audioteca, crea una serie y sube tus audios."),
        ],
      },
      {
        version: "1.3",
        fecha: "2026-10-03",
        resumen:
          "Lo estable de esta versión son las aplicaciones para escuchar música y para subir música. También llegan aplicaciones que todavía están en construcción: Calendario, Escribir, Hojas y Árbol, que buscan re-arquitectar aplicativos de uso general hoy en día.",
        cambios: [],
      },
    ],
  },
];
