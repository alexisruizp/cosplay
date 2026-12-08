# Cosplay

Proyecto escolar de Aplicaciones Web: una página adaptable para presentar una galería de cosplay y organizar trabajos de ejemplo.

## Secciones

- **Presentación:** introducción al proyecto.
- **Galería:** cinco cosplays identificados por personaje y juego; cada tarjeta abre una descripción.
- **Equipo:** tres tarjetas editables para agregar los nombres y funciones reales.
- **Nosotros:** misión y visión del equipo.
- **Agendar trabajo:** formulario con persona, fecha del pedido, anticipo, fecha de entrega, descripción y estatus.
- **Trabajos pendientes:** lista de trabajos guardados con opción de actualizar su estatus.
- **Contacto y ubicación:** reemplaza los campos entre corchetes con información que el equipo pueda compartir.
- **Referencias:** nombres y archivos locales usados en la galería.

## Guardado y validación

El formulario valida los campos requeridos, que el anticipo no sea negativo y que la fecha de entrega sea igual o posterior a la del pedido. Los trabajos se guardan en `localStorage` mediante una API pequeña definida en `JS/app.js`; permanecen en el mismo navegador y computadora.

Esto es almacenamiento local de práctica, no un servidor o API remota. Los datos no se comparten entre dispositivos ni se deben usar para información privada o pagos reales. Si se borran los datos del navegador, también se borran los trabajos guardados.

## Datos por completar

En `index.html`, reemplaza los marcadores `[Nombre del integrante]`, `[Agrega el correo del equipo]` y `[Agrega tu ciudad o comunidad]` con los datos que decidan publicar. Ajusta misión, visión y funciones a las del equipo.

## Estructura

```text
.
├── CSS/
│   └── styles.css
├── images/
│   ├── cosplay-blanco-retrato.jpg
│   ├── cosplay-lila-exterior.jpg
│   ├── cosplay-rojo-exterior.jpg
│   ├── cosplay-rubio-interior.jpg
│   └── cosplay-verde-interior.jpg
├── JS/
│   └── app.js
├── JavaScript_DOM/
├── index.html
└── README.md
```

## Cómo probarlo

Abre `index.html` en un navegador moderno. Prueba la navegación en pantalla pequeña, abre una tarjeta de la galería y agrega un trabajo de prueba con fecha de entrega válida. Recarga la página para comprobar que el trabajo sigue guardado. Para borrar los datos de prueba, limpia el almacenamiento local del sitio desde las herramientas del navegador.

## Git: trabajar con ramas

El repositorio debe conservar `main` y al menos una rama de trabajo. Para iniciar un cambio, crea una rama con un nombre que describa la tarea:

```bash
git switch -c feature/agenda-trabajos
git add .
git commit -m "Agregar agenda de trabajos"
git push -u origin feature/agenda-trabajos
```

Después, abre un pull request de esa rama hacia `main`. Cuando se revise y se integre el cambio, puedes iniciar otra tarea en una rama nueva:

```bash
git switch main
git pull
git switch -c feature/datos-del-equipo
```

Así se mantienen varias ramas durante el desarrollo sin trabajar directamente sobre `main`.
