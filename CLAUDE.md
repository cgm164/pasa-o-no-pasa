# ¿Pasa o no pasa?

Juego web hecho por un equipo de diseñadoras que están aprendiendo. Explica lo
que haces en frases cortas y sin jerga.

## Reglas del equipo

- Cada escuadra solo toca los dos archivos de su pieza en `piezas/`. No cambies
  `index.html`, `juego.js` ni `estilos.css`: si hace falta, dilo y pregunta.
- Usa la API de `window.Juego` descrita al principio de `juego.js`.
- HTML, CSS y JavaScript sencillos, sin librerías ni herramientas que instalar.
  El juego se abre con doble clic en `index.html`.
- Usa las variables de color de `estilos.css`.

## Reglas de accesibilidad

- Botones de verdad (`<button>`), nunca un `div` con clic.
- Todo se juega con el teclado y el foco siempre se ve.
- Contraste de 4,5:1 en el texto de la interfaz. Los colores de la ronda son
  la excepción: son el juego.
- Lo que cambia en pantalla (acierto, fallo, fin) se anuncia con
  `Juego.anunciar()`.
- Cuando cambia la pantalla, el foco va a su título o a su primer botón.
- Áreas de pulsación de al menos 44 × 44 px.
