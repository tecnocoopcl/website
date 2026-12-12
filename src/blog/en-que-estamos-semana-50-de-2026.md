---
title: "¿En qué estamos? Semana 50"
description: "Reporte semanal de la cooperativa, semana 50 de 2026, del 7 al 13 de diciembre: la beta 18 de espacio, con nudos, hebras, temporalidades y piezas en Trenzador, más tipos de fuente y lectura de PDF, Claude como ayudante de análisis, documentos compartidos en Escribir y encuestas colaborativas y públicas en Encuestador."
resumen: "Trenzador habla de nudos y tramas, explora hebras y temporalidades y escribe piezas que citan sus fuentes; Escribir comparte documentos, y Encuestador permite editar una encuesta entre varias personas y abrirla con un código o un QR."
autor: alejandro-bustos-nunez
date: 2026-12-13
---
Seguimos con el reporte semanal. Si te perdiste el anterior, está en [¿En qué estamos? Semana 49](/blog/en-que-estamos-semana-49-de-2026/). El detalle de cada versión de espacio está en las [notas de versión](/notas-de-version/).

El 12 de diciembre salió la **3.0.0-beta.18** de espacio. La beta.17 no llegó a publicarse, así que sus cambios vienen en esta. Buena parte de lo que la semana pasada estaba en desarrollo ya lo puedes probar.

## Trenzador: nudos, hebras y temporalidades

Trenzador adopta un lenguaje propio para las relaciones del análisis:

- **Nudos y tramas.** Las relaciones entre fuentes pasan a llamarse *nudos*, y la red muestra nudos, tramas y memos.
- **Hebras.** La red agrupa las fuentes en hebras, para ver qué conjuntos se van formando.
- **Temporalidades.** La línea de tiempo reconstruye temporalidades con acontecimientos y preguntas por aclarar, cada una fundamentada en fuentes y pasajes.
- **Fuentes candidatas.** Una trama propone fuentes desde la red. Las revisas en el lector y decides si las aceptas o las descartas.

## Trenzador: piezas que citan sus fuentes

Ahora puedes escribir **piezas** en Markdown dentro de la unidad. Una pieza invoca tramas, hallazgos y otras piezas, y cita las fuentes en formato APA. Así el texto que vas armando queda sostenido en el análisis y no en una copia aparte.

## Trenzador: agregar y leer fuentes

- **Tipos de fuente.** Cada unidad declara sus tipos de fuente, con el código de su identificador y los datos de su ficha. Hay dos configuraciones de partida, trabajo de campo e investigación documental, que se editan en *Corpus › Configuración*. Participantes y diagramas también pueden ser fuentes.
- **Varias fuentes a la vez.** Puedes agregarlas desde la última carpeta usada o arrastrando archivos sobre la ventana. Si el nombre del archivo trae un identificador (por ejemplo `DDC-010.pages`), Trenzador lo usa, y antes de agregarlas puedes revisarlas.
- **PDF sobre el original.** Los PDF se leen tal cual, con una columna de fuentes con buscador al lado. Al convertirlos a Markdown, cada página queda marcada y las citas se ubican por página («p. 12»).

## Trenzador: más cómodo para trabajar

- Los paneles cambian de ancho arrastrando su borde: Propiedades, libro de códigos, columna de fuentes y lista de tramas.
- El libro de códigos muestra los códigos de cada fuente, y en Codificación los pasajes se editan en tarjetas.
- La ficha de una trama se lee como un texto, con el nombre y la pregunta como títulos.
- Puedes eliminar varios nudos de una vez, y al completar un nudo la vista ya no pierde su contexto.

## Claude como ayudante de análisis

Si se lo permites, Claude puede trabajar sobre un corpus de Trenzador: buscar, editar fuentes, tipos, códigos y pasajes, fusionar y agrupar códigos, editar tramas, renombrar fuentes en bloque y limpiar relaciones. Además, se entera de inmediato cuando cambian las herramientas de espacio, sin tener que reconectarlo.

La interpretación sigue siendo tuya: Claude ayuda con el trabajo de orden, y lo que codifica tiene que citar literal el texto de la fuente.

## Escribir: documentos compartidos

Ahora puedes **compartir un documento de Escribir** con otras personas. Lo editan desde su espacio y, al guardar, cada una ve lo que guardaron las demás: las ediciones se mezclan en vez de pisarse. Escribir y Presentaciones estrenan además un mismo diálogo para abrir archivos.

## Encuestador: encuestas entre varias personas, y públicas

- **Editar entre varias personas.** Cada encuesta vive en su propia carpeta y se comparte completa. Quienes la reciben la ven en *Compartidas conmigo*, la editan y ven sus resultados; solo quien la creó la publica.
- **Código, enlace y QR.** Cada encuesta publicada muestra su código corto, el enlace y un QR que puedes descargar como SVG.
- **Encuestas abiertas.** Vuelve el acceso «Cualquier persona con el código o el enlace». Esas respuestas son siempre anónimas y no piden iniciar sesión; en la web pasan por una verificación contra bots.
- En *Resultados* ves cuántas respuestas recibieron tus encuestas este mes.

## Diagramador y otros arreglos

- En el **Diagramador**, las flechas pueden llevar un texto corto.
- Trenzador y Diagramador ya no capturan ⌘S ni la barra espaciadora cuando tienes otra app delante.
- Compartir funciona aunque el permiso venga de una carpeta superior, y la vista ya no se queda en «Cargando…» si algo falla.

## En desarrollo

La papelera de **Archivos** (borrar manda a la papelera del Pod, con *Deshacer*) y la descarga de carpetas como ZIP vienen en la beta, pero Archivos **todavía está en desarrollo**: puede cambiar antes de estabilizarse.

## Lo que viene

Seguimos estabilizando lo de esta beta. Para probarla, activa "Recibir versiones beta" en *Configuración*, pestaña *Actualizaciones*.
