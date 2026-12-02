/*
 * PIEZA 2 · RONDA (escuadra 2)
 *
 * Esto es una versión PROVISIONAL para que las demás escuadras puedan probar
 * el juego. Vuestra tarea es cambiarla por la ronda de verdad: mirad la
 * tarea «Pieza 2 · Ronda» en GitHub y el wireframe de Figma.
 *
 * Solo tocáis este archivo y ronda.css.
 */
(function () {
  const contenedor = document.getElementById("ronda");

  Juego.al("ronda", (pareja) => {
    contenedor.innerHTML = `
      <p class="pendiente">Ronda provisional · la hace la escuadra 2</p>
      <p style="color:${pareja.texto};background:${pareja.fondo};padding:1rem">
        Texto de ejemplo
      </p>
      <button type="button" data-cree="si">Pasa</button>
      <button type="button" data-cree="no" class="secundario">No pasa</button>
    `;
    contenedor.querySelectorAll("button").forEach((boton) => {
      boton.addEventListener("click", () => {
        Juego.responder(boton.dataset.cree === "si");
        Juego.siguiente();
      });
    });
    contenedor.querySelector("button").focus();
  });
})();
