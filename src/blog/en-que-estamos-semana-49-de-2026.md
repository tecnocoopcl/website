---
# BORRADOR: reporte de la semana 49, para completar durante la semana.
# Mientras tenga `borrador: true` se ve en `npm run dev` y no se publica.
# Los comentarios <!-- … --> no se ven en la página: son notas para completar.
borrador: false
title: "¿En qué estamos? Semana 49"
description: "Reporte semanal de la cooperativa, semana 49 de 2026, del 30 de noviembre al 6 de diciembre: la beta.14 con una Bóveda cifrada en Archivos y Trenzador con anonimización asistida, Correo en espacio, Encuestador por pasos y solo para socios, asistentes como Claude, Documentos al día e identidad propia para las aplicaciones."
resumen: "Sale la beta.14 con la Bóveda y un Trenzador que ayuda a anonimizar, Correo llega a espacio, el Encuestador se responde por pasos y solo con sesión, Claude puede usar tus apps si lo permites, y las aplicaciones de la cooperativa tienen identidad propia."
autor: alejandro-bustos-nunez
date: 2026-11-30
---
Seguimos con el reporte semanal. Si te perdiste el anterior, está en [¿En qué estamos? Semana 48](/blog/en-que-estamos-semana-48-de-2026/). El detalle de cada versión de espacio está en las [notas de versión](/notas-de-version/).

## Correo llega a espacio

La semana pasada contamos que la cooperativa ya recibía correo. Ahora también se puede leer: la beta 3.0.0-beta.12 trae la aplicación **Correo**. Al activar la casilla, la cooperativa puede dejar los mensajes que llegan en tu [Pod](/como-funciona/#pods), sin poder leer ni borrar lo que ya tienes. La aplicación muestra remitente, asunto, texto y adjuntos, y guarda el original para que lo abras con cualquier programa de correo.

La beta.14 corrige un error que impedía a Archivos encontrar tu buzón con la identidad nueva en `id.tecnocooperativa.cl`.

Por ahora la cooperativa solo recibe correo, no lo envía. Si quieres una casilla, escríbenos a correo@tecnocooperativa.cl.

<!-- Completar: cuántas casillas se activaron esta semana, si hubo problemas. -->

## Encuestador, solo para socios

El Encuestador tuvo varios cambios:

- **Secciones** entre las preguntas, con título y una explicación, para agrupar las preguntas de un mismo tema (beta.11).
- **Pasos** (beta.13): un paso parte una página nueva, y quien responde ve un paso a la vez, con su avance («Paso 2 de 3»).
- **Importar una encuesta desde un archivo JSON**, que se abre como borrador para revisarla antes de publicar (beta.11).
- **Las encuestas ahora son solo para socios.** Para responder hay que iniciar sesión con la cuenta de la cooperativa, y cada respuesta queda asociada a quien la envía, salvo que la encuesta sea anónima: ahí también se pide la sesión, pero no se guarda quién respondió. Además, las respuestas se revisan según el tipo de pregunta antes de guardarlas.

La beta.12 también corrige dos errores: el Encuestador se caía al crear una encuesta nueva, y en el tema oscuro sus tarjetas se montaban unas sobre otras.

## Asistentes: Claude usa tus aplicaciones, si tú quieres

La beta.13 agrega en *Configuración* la sección **Asistentes**. Ahí puedes dejar que Claude (u otro cliente compatible con MCP) use Notas, Escribir, Por Hacer, Calendario, Encuestador, Presentaciones y Trenzador **con tu sesión**. Viene apagado, y tú eliges qué aplicaciones se exponen.

La beta.14 suma el Diagramador: un asistente puede listar, leer, crear y editar diagramas, y la vista se actualiza cuando lo hace.

## Documentos al día

Desde la beta.14, espacio guarda en tu computador una copia de tus documentos de texto (`.md` y `.txt`), y la mantiene al día cuando algo cambia en el Pod, sin que tengas que recargar. Esa copia es la que usan las búsquedas de Notas, así que ya no hace falta bajar todo desde el Pod cada vez. Los detalles están en el [ADR-040](https://github.com/tecnocoopcl/espacio/blob/release/3.0.0-beta/docs/ADR-040-espejo-local.md).

## Bóveda: una carpeta cifrada en Archivos

Hasta ahora, lo que guardabas en tu Pod lo podía leer el servidor de la cooperativa. Con la **Bóveda**, que llega en la beta.14, puedes proteger una carpeta: `Boveda/` en la raíz de tu Pod. Lo que pones ahí se cifra **en tu computador** antes de subir, así que el servidor guarda los archivos pero no puede leerlos.

- Se activa en *Configuración › Bóveda*, que te entrega un **código de recuperación** para abrirla en otro computador. Guárdalo bien.
- Se usa desde **Archivos** como cualquier carpeta: subir, abrir, descargar y ver videos, incluso adelantándolos.
- Por ahora no se comparte con otras personas ni se sincroniza con carpetas de tu computador, y las aplicaciones web y los asistentes como Claude no pueden verla.

Es el primer paso para proteger material delicado, como los originales de una investigación, antes de que espacio 3 sea la versión estable. El detalle técnico está en el [ADR-041](https://github.com/tecnocoopcl/espacio/blob/release/3.0.0-beta/docs/ADR-041-boveda.md).

## Trenzador: anonimizar, fotografías y línea de tiempo

La beta.14 trae muchas novedades para Trenzador. Las principales:

- **Anonimización asistida.** Trenzador busca en tu computador correos, teléfonos y RUT en una fuente y, si lo aceptas, le pide a la IA de la cooperativa que proponga otros datos sensibles, como nombres, cargos o lugares. Tú decides cada reemplazo: en una aparición, en la fuente o en toda la unidad. La clave que une cada seudónimo con su identidad queda en un área privada que no se exporta ni se envía.
- **Copia fiel o anonimizada.** Puedes exportar cualquiera de las dos versiones de una fuente, a tu computador o al Pod, y abrir después su ubicación en Archivos.
- **Fotografías.** Puedes marcar zonas de una imagen y codificar cada recorte como un pasaje, sin tocar el original.
- **Línea de tiempo.** Los pasajes pueden servir de evidencia de acontecimientos, reunir versiones de varias fuentes y ordenarse en una secuencia, con fechas exactas, aproximadas o imprecisas.
- **Más herramientas de análisis.** El Libro de códigos muestra en cuántas fuentes aparece cada código. La red guarda la posición de los nodos y se exporta como SVG. Los cabos sueltos son una lista de tareas, y en macOS se pueden leer documentos de Pages.

## Un caso de uso: Trenzador

Raúl Zuleta, socio de la cooperativa, contó cómo Trenzador nació para reunir un corpus etnográfico disperso y terminó acompañando su análisis: [Construir Trenzador también fue parte del análisis](/blog/construir-trenzador-tambien-fue-analizar/). Si usas espacio para algo propio, nos interesa conocerlo.

## Las aplicaciones de la cooperativa tienen identidad propia

Para dejar el correo en tu Pod, la cooperativa necesita que una aplicación escriba ahí aunque tú no estés conectado. Hasta ahora esa identidad se armaba a mano y dependía de la cuenta de una persona. El 24 de noviembre, al rehacer el servidor de los Pods, ese vínculo se perdió y el correo llegaba, pero no se podía guardar.

Ahora **medio da de alta las aplicaciones**, igual que da identidad a los socios. Cada aplicación tiene su propio WebID, y antes de que pueda escribir en un Pod, la cooperativa la revisa y la **certifica**. En la certificación se fija en qué carpeta de tu Pod puede trabajar (por ejemplo, `Aplicaciones/correo/`) y qué puede hacer ahí. Para Correo, solo agregar mensajes nuevos.

Esto importa por dos razones. La primera es que ninguna aplicación queda atada a la cuenta de un socio. La segunda es que, si una aplicación se retira, sus permisos no reviven aunque después aparezca otra con el mismo nombre. Tú sigues decidiendo: el permiso lo das en tu Pod, y lo puedes quitar cuando quieras.

## La mudanza a tecnocooperativa.cl

Terminamos de mudar lo principal al dominio de la cooperativa: los Pods, las identidades, la API y las aplicaciones Archivador, Notas, Por Hacer y Encuestador. Con la beta.12, espacio ya no depende de ningún dominio anterior para funcionar. El detalle está en [Nos mudamos a tecnocooperativa.cl](/blog/nos-mudamos-a-tecnocooperativa-cl/).

Si usas la beta, **tienes que volver a iniciar sesión** con tu cuenta en `pods.tecnocooperativa.cl`. Las cuentas del servidor anterior ya no reciben avisos ni mensajes.

<!-- Actualizar si cambió algo desde el reporte de la mudanza: ¿se migraron los socios pendientes (Daphne, Tomás, Gonzalo)? ¿se apagó el servidor anterior? ¿Árbol ya tiene dirección nueva? -->

## Lo que viene

Desde ahora, **todo el trabajo va a la beta de espacio 3**. La versión 2 ya no va a recibir cambios, ni siquiera arreglos: la puedes seguir usando, pero lo nuevo y lo que se corrija va a llegar solo por la beta.

Para pasarte, activa "Recibir versiones beta" en *Configuración*, pestaña *Actualizaciones*.
