---
title: "¿En qué estamos? Semana 51"
description: "Reporte semanal de la cooperativa, semana 51 de 2026, del 14 al 20 de diciembre: las betas 19, 20 y 21 de espacio, con documentos y diagramas que se comparten con un enlace, la línea de tiempo de Trenzador al alcance de Claude, un Diagramador más completo, imágenes sin metadatos en Archivos, buscar en el pod, Cuaderno en el catálogo y la beta como descarga principal del sitio."
resumen: "Escribir y el Diagramador comparten con un enlace público, Claude puede trabajar con la línea de tiempo de Trenzador, el Diagramador suma capas y flechas más flexibles, Archivos le quita los metadatos a tus fotos y ahora busca en todo tu pod, y llega Cuaderno."
autor: alejandro-bustos-nunez
date: 2026-12-20
---
Seguimos con el reporte semanal. Si te perdiste el anterior, está en [¿En qué estamos? Semana 50](/blog/en-que-estamos-semana-50-de-2026/). El detalle de cada versión de espacio está en las [notas de versión](/notas-de-version/).

El 16 de diciembre salieron dos betas de espacio, la **3.0.0-beta.19** y la **beta.20**, y justo al cierre de la semana, la madrugada del 21, la **beta.21**. Esto es lo que traen.

## Compartir con un enlace

Hasta ahora, compartir un documento o un diagrama era solo con otras personas de la cooperativa. Desde la beta.19 también puedes compartirlo con **un enlace público**:

- **Escribir:** en *Compartir*, elige «Cualquiera con el enlace puede verlo». Quien lo abra ve el documento con formato en `visor.tecnocooperativa.cl`, sin tener que instalar espacio.
- **Diagramador:** *Compartir* también entrega un enlace público. El diagrama se ve en el mismo visor y se actualiza cada vez que lo guardas.

Ojo: cualquiera que tenga el enlace puede verlo, así que úsalo solo para lo que quieras mostrar.

## Trenzador: una línea de tiempo más precisa

- Los acontecimientos ahora admiten fechas con **precisión de año, década o siglo**, para cuando la fuente no dice el día exacto.
- Puedes separar los acontecimientos en **carriles**, por ejemplo uno por fuente, para comparar versiones.
- Si se lo permites, **Claude puede leer, agregar, editar y eliminar eventos** de la línea de tiempo. Cada evento guarda la fecha tal como aparece en la fuente y los pasajes o fuentes que lo respaldan.

También hay arreglos en la Bóveda: abrir una unidad ya no deja una copia a medias si se corta la conexión (se reintenta, y si falla te dice qué archivo), y Trenzador ya no sube la unidad cada pocos segundos cuando no hay cambios.

## Diagramador más completo

- Puedes **cambiar el tipo** de un elemento, **mover una selección a otra capa** y **reordenar las capas**.
- En las flechas puedes elegir de qué lado sale y a qué lado llega cada una, e **invertirlas**.
- Claude también puede trabajar con capas, la plantilla de cartografía y el sentido de las flechas.

Y varios arreglos: los elementos ya no desaparecen al arrastrarlos, el SVG exportado lleva el texto de las flechas y los estilos de cada forma, no se pueden agregar ni pegar elementos en capas ocultas o bloqueadas, y *Deshacer* en un texto vuelve de a una edición.

## Archivos: fotos sin metadatos

Las fotos guardan más de lo que se ve: la ubicación GPS donde se tomaron, fechas, el número de serie de la cámara o el nombre de quien la sacó. Desde la beta.20, en **Archivos** puedes hacer clic derecho sobre una imagen de tu Pod y **quitarle los metadatos**, ya sea reemplazando el original o dejando al lado una copia «(sin metadatos)».

Funciona con JPEG, PNG y WebP sin perder calidad, y también con TIFF, HEIC y varios formatos RAW. Los RAW de Canon (CR3) y Fujifilm (RAF) todavía no.

Esta función tiene una historia especial: tuvimos **la primera junta presencial de la cooperativa**, y la limpieza de metadatos se desarrolló en la segunda parte de ese taller, entre todos. Gracias a quienes vinieron.

Recuerda que Archivos sigue en desarrollo y puede cambiar.

## Beta.21: buscar en tu pod y Cuaderno

La beta.21 salió como regalo de Navidad 🎄:

- **Buscar en tu pod:** en la barra de **Archivos** hay un buscador que revisa los nombres de todo tu pod y el texto de los documentos de `Documentos/`. No le importan las tildes ni las mayúsculas, y resalta lo que encuentra. Más adelante otras apps podrán usar el mismo buscador, y cada una verá solo lo que puede leer.
- **Un menú con todo en Archivos:** el clic derecho sobre cualquier archivo o carpeta muestra todas sus acciones (abrir, descargar, favoritos, compartir, renombrar, borrar), y cada fila tiene un botón «…» con el mismo menú. *Quitar metadatos* ahora está en el submenú *Utilidades*.
- **Cuaderno, en el catálogo:** un diario por día y páginas sueltas con tareas y textos, que se guardan en `Documentos/Cuaderno/` de tu Pod.
- **Claude en tu Cuaderno:** si se lo permites, Claude puede listar, leer y buscar en tu Cuaderno por texto o por #etiqueta, anotar y marcar tareas, tanto en los días como en las páginas sueltas.
- **Cámara y micrófono para mini-apps:** las mini-apps del catálogo pueden pedir la cámara y el micrófono, siempre con tu acuerdo.

## La beta, ahora como descarga principal

La versión 3 sigue en beta, pero es la única que mantenemos. Por eso, desde esta semana el botón de descarga del sitio entrega la última beta y no la 2.10.0.

Si ya tienes espacio 2 instalado, no se actualiza solo a la beta. Para pasarte, activa "Recibir versiones beta" en *Configuración*, pestaña *Actualizaciones*, o [descarga espacio](/aplicaciones/espacio/) de nuevo.
