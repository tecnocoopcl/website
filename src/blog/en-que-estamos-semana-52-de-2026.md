---
title: "¿En qué estamos? Semana 52"
description: "Reporte semanal de la cooperativa, semana 52 de 2026, del 21 al 27 de diciembre: la beta 22 de espacio, con fórmulas, tipografías y páginas en Escribir, el arreglo de las caídas del servidor de los Pods y su respaldo diario, espacio en el celular con Calendario, Notas, Audioteca y avisos de tus eventos, y mejoras en Notas y la Audioteca."
resumen: "Escribir suma fórmulas, tipografías y páginas, arreglamos lo que hacía caer el servidor de los Pods y ahora se respaldan a diario, ya puedes usar Calendario, Notas y la Audioteca en el celular, con avisos de tus eventos, y Notas y la Audioteca son más cómodas de recorrer."
autor: alejandro-bustos-nunez
date: 2026-12-30
---
Seguimos con el reporte semanal. Si te perdiste el anterior, está en [¿En qué estamos? Semana 51](/blog/en-que-estamos-semana-51-de-2026/). El detalle de cada versión de espacio está en las [notas de versión](/notas-de-version/).

El 22 de diciembre salió la **3.0.0-beta.22** de espacio. Si usas una beta anterior, actualízala: más abajo contamos por qué.

## Escribir: fórmulas, tipografías y páginas

- **Fórmulas en LaTeX.** Escríbelas entre `$$` y `$$` o con el botón ∑, que muestra una vista previa. Para cambiar una fórmula, haz clic en ella. Al exportar a Word salen como texto LaTeX.
- **Tipografía de la hoja.** Puedes elegir entre las incluidas y las que tengas instaladas en tu computador.
- **Páginas.** El documento se ve en páginas tamaño carta, una bajo otra, en vez de una sola tira larga.

## Por qué se caían los Pods

El servidor de los Pods se estaba quedando sin memoria y se caía. La causa era nuestra: para avisarte al instante de cada cambio, espacio dejaba suscripciones en el servidor, y se fueron acumulando hasta pasar las 15 mil.

La beta.22 ya no las usa y las apagamos también en el servidor. A cambio, espacio revisa cada cierto tiempo:

- Los **mensajes nuevos** pueden tardar hasta 5 minutos en avisar. Con el chat abierto, unos 20 segundos.
- Los **cambios que haces desde otro computador** aparecen en unos 2 minutos, o al volver a la ventana.
- **Encuestador** ya no avisa en el momento si otra persona cambia la encuesta que tienes abierta. Al guardar, los cambios de ambas se siguen juntando.

## Tus Pods, con respaldo diario

Hasta ahora los Pods vivían en un solo equipo, sin copia: si fallaba su disco, se perdían. Desde el 29 de diciembre se copian **una vez al día a otro equipo** de la cooperativa. La primera copia ya está hecha y verificada.

No tienes que activar nada: incluye los Pods de todas las personas de la cooperativa.

## espacio en el celular

Ya puedes abrir parte de espacio en el teléfono, en [movil.tecnocooperativa.cl](https://movil.tecnocooperativa.cl). Por ahora trae tres aplicaciones. Calendario y Notas usan los mismos datos de tu [Pod](/como-funciona/#pods) que ves en el computador:

- **Calendario:** vistas de semana, mes y día, para revisar, crear y editar eventos.
- **Notas:** las notas de `Documentos/`, para leerlas, editarlas y crear nuevas.
- **Audioteca:** para buscar y escuchar los audios de los socios sin salir de la app. Llegó el 29 de diciembre, ya cerrada la semana.

También el 29 llegaron los **avisos del calendario**: el teléfono te avisa antes de un evento, aunque tengas la app cerrada. Se activan en *Cuenta*, y después eliges en cada evento si quieres aviso y con cuánta anticipación. Para mandarlos, la cooperativa necesita leer tu calendario (no puede cambiarlo), y deja de hacerlo cuando los desactivas. En iPhone, primero hay que instalar la app.

Y arreglamos lo más incómodo: la sesión se cerraba a la hora. Ahora dura hasta 14 días.

Para instalarla, entra a esa dirección y agrégala a tu pantalla de inicio. En iPhone, desde Safari: *Compartir* › *Agregar a pantalla de inicio*. En Android, desde el menú de Chrome: *Instalar app*.

## Notas: una sola vista

En [Notas](https://notas.tecnocooperativa.cl) ya no hay que cambiar entre editar y leer: la nota siempre se ve con formato y se edita ahí mismo. Además:

- Puedes **plegar secciones** desde sus títulos.
- Las **tablas anchas** usan todo el espacio disponible y se pueden abrir a pantalla completa.

## Audioteca: más fácil de recorrer

En la [Audioteca](https://audioteca.tecnocooperativa.cl), cada pieza dice qué lugar ocupa en su serie y enlaza la anterior y la siguiente. También puedes volver a la serie o al inicio con un clic, y la lista queda donde la dejaste.

## En desarrollo

Esto todavía no está publicado:

- **Contactos:** una libreta en tu Pod con las personas con las que compartes, para no tener que recordar su usuario o su WebID al compartir desde Archivos o Escribir, o al escribirles en Mensajes.
- **LoRa:** mensajes de texto por radio, sin internet, con una placa Meshtastic conectada al computador. Nos falta probarla entre dos placas.
- **Escribir:** elegir entre ver el documento en páginas o como un texto continuo.

Para probar la beta, [descarga espacio](/aplicaciones/espacio/) o, si ya lo tienes, activa "Recibir versiones beta" en *Configuración*, pestaña *Actualizaciones*.
