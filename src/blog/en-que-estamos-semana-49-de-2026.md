---
title: "¿En qué estamos? Semana 49"
description: "Reporte semanal de la cooperativa, semana 49 de 2026, del 30 de noviembre al 6 de diciembre: las betas 15 y 16 de espacio, con un Trenzador reordenado que guarda sus unidades en la Bóveda, la IA cooperativa firmada con tu sesión, mini-apps que pueden conversar con ella, un Diagramador para cartografías y apps en su propia ventana."
resumen: "Trenzador se reordena y guarda sus unidades en la Bóveda, la IA cooperativa solo responde con tu sesión, las mini-apps pueden usarla, el Diagramador suma capas y cartografías, y cada app se puede abrir en su propia ventana."
autor: alejandro-bustos-nunez
date: 2026-12-06
---
Seguimos con el reporte semanal. Si te perdiste el anterior, está en [¿En qué estamos? Semana 48](/blog/en-que-estamos-semana-48-de-2026/). El detalle de cada versión de espacio está en las [notas de versión](/notas-de-version/).

El 2 de diciembre salieron dos betas de espacio, la 3.0.0-beta.15 y la beta.16. Casi todo lo que cuento aquí viene en ellas.

## Trenzador: un orden nuevo, y las unidades en la Bóveda

La beta.15 reordena Trenzador:

- **Un menú de proceso vertical** a la izquierda, que se pliega a una franja de iconos. Las vistas siguen el orden del trabajo: **Corpus → Análisis → Visualizaciones**, y los pasos con algo pendiente muestran un aviso.
- **Abre directo la última unidad**, sin pantalla de entrada. Las unidades se cambian desde el menú lateral o desde *Archivo*.
- **Responde más rápido** al escribir y al moverse por la red. ⌘S guarda lo que tengas entre manos en la vista activa.

Además, Trenzador ahora **guarda las unidades hermenéuticas en la [Bóveda](/blog/en-que-estamos-semana-48-de-2026/)** de tu Pod, la carpeta que se cifra en tu computador antes de subir. La unidad sigue siendo una copia de trabajo en tu computador, y la réplica cifrada es la de referencia. Antes de subir, Trenzador la compara con la del Pod para no pisar los cambios que hayas hecho desde otro computador.

## La IA de la cooperativa, solo con tu sesión

Los pedidos a la IA de la cooperativa (las aplicaciones IA y Generativa, y la revisión de datos sensibles de Trenzador) ahora **van firmados con tu sesión de socio**. Así medio puede negarse a encender el computador de la IA con pedidos anónimos, que gastan energía sin que sepamos de quién vienen.

La firma está atada a una clave que solo tiene tu computador y no sirve para entrar a tu Pod. Si no has iniciado sesión, no se envía nada y espacio te pide entrar.

## Mini-apps que conversan con la IA

Con la SDK 0.6.0, una mini-app del catálogo de la cooperativa puede conversar con la IA cooperativa a través de espacio. Antes del primer envío, espacio te pide acuerdo y te dice a dónde va el texto, que el pedido va con tu cuenta y qué queda registrado. La mini-app no gana acceso a internet ni a más carpetas de tu Pod.

Solo pueden pedirlo las apps del catálogo que viene con espacio, no un sitio cualquiera, y cada una tiene topes de mensajes, de texto y de pedidos por minuto.

## Diagramador: capas y cartografías

La beta.16 trae varias novedades para el Diagramador:

- **Plantilla «Cartografía institucional»**, con una paleta de espacios y **capas** que se pueden ocultar o bloquear. Los diagramas que ya tenías pasan a una capa *General* sin perder nada.
- **Exporta** SVG y JSON editable, e **importa** copias sin pisar el original.
- **Selección múltiple**, copiar y pegar, duplicar, alinear, distribuir y ordenar, además de menús contextuales, atajos y tutoriales básicos.
- **Más espacio para el lienzo**: la lista de diagramas pasa a un menú *Diagramas* en la barra superior, y el inspector se oculta con ⌘\. Los textos sobre las formas ahora tienen contraste suficiente para leerse.

## Cada app en su propia ventana

Desde la beta.15 puedes abrir una app en una ventana aparte: clic derecho en su pestaña › *Abrir en ventana nueva*. Sirve, por ejemplo, para tener una fuente de Trenzador a un lado y tus notas al otro. La misma beta trae los temas nuevos de espacio, claro y oscuro, con una tipografía unificada.

## En desarrollo: todavía no llega a una beta

Esta semana se trabajó bastante más de lo que salió en las betas. **Muchos de estos cambios todavía no se estabilizan en una beta**, así que aún no los puedes probar, y pueden cambiar o quedarse fuera antes de llegar.

En Trenzador:

- **Nudos y tramas.** Trenzador adopta este lenguaje para hablar de las relaciones del análisis. El tutorial suma la curaduría relacional y distingue tres redes analíticas.
- **Más tipos de fuente.** Se pueden agregar participantes y diagramas como fuentes. También se podrán declarar los tipos de fuente de cada unidad, con su identificador y su ficha, partiendo de una configuración para trabajo de campo o para investigación documental.
- **Agregar fuentes más fácil.** Se podrán importar varias a la vez desde la última carpeta usada, arrastrar archivos a la ventana y conservar los identificadores originales al importar.
- **Leer PDF sobre el original**, con una columna de fuentes con buscador. Al convertirlos a Markdown, cada página queda marcada y las citas se ubican por página («p. 12»).
- **Hebras y temporalidades.** Se podrán explorar hebras en la red, reconstruir temporalidades e hilar fuentes candidatas desde la red.
- **Más comodidad para trabajar.** Habrá paneles que cambian de ancho arrastrando su borde, un libro de códigos con los códigos de cada fuente, pasajes en tarjetas y borrado de relaciones en lote.
- **Claude como ayudante de análisis.** Si se lo permites, Claude podrá buscar en un corpus, editar fuentes, códigos y pasajes, fusionar códigos, renombrar fuentes en bloque y limpiar relaciones. Además, se enterará de inmediato cuando cambien las herramientas de espacio.

En otras aplicaciones:

- **Diagramador:** las flechas podrán llevar un texto corto.
- **Archivos:** borrar mandará a la papelera del Pod, con *Deshacer*, y las carpetas se podrán descargar como ZIP.

Parte de esto llegará en la beta.17, que estamos preparando.

<!-- Confirmar antes de publicar: ¿salió la beta.17? Si salió, mover lo que trae arriba como novedad y dejar aquí solo lo que siga en ramas (nudos y tramas, participantes y diagramas como fuentes, hebras y temporalidades, hilar candidatas, borrar relaciones en lote). -->

## Lo que viene

Seguimos estabilizando lo de arriba para que llegue a la beta. Para probar la beta, activa "Recibir versiones beta" en *Configuración*, pestaña *Actualizaciones*.
