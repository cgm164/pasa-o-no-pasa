/*
 * PIEZA 3 · MARCADOR (escuadra 3)
 *
 * Esto es una versión PROVISIONAL para que las demás escuadras puedan probar
 * el juego. Vuestra tarea es cambiarla por el marcador de verdad: mirad la
 * tarea «Pieza 3 · Marcador» en GitHub y el wireframe de Figma.
 *
 * Solo tocáis este archivo y marcador.css.
 */
(function () {
  const contenedor = document.getElementById("marcador");

  Juego.al("cambio", (estado) => {
    contenedor.innerHTML = `
      <p class="pendiente">
        Marcador provisional · lo hace la escuadra 3 ·
        Ronda ${estado.ronda}/${estado.rondas} · ${estado.puntos} puntos ·
        racha ${estado.racha} · ${estado.segundos} s
      </p>
    `;
  });
})();
