/*
 * PIEZA 4 · FINAL (escuadra 4)
 *
 * Esto es una versión PROVISIONAL para que las demás escuadras puedan probar
 * el juego. Vuestra tarea es cambiarla por la pantalla final de verdad: mirad
 * la tarea «Pieza 4 · Final» en GitHub y el wireframe de Figma.
 *
 * Solo tocáis este archivo y final.css.
 */
(function () {
  const contenedor = document.getElementById("final");

  Juego.al("pantalla", (pantalla) => {
    if (pantalla !== "final") return;
    const e = Juego.estado;
    contenedor.innerHTML = `
      <h2 id="titulo-final" tabindex="-1">Fin de la partida</h2>
      <p class="pendiente">Final provisional · lo hace la escuadra 4</p>
      <p>${e.puntos} puntos · ${e.aciertos} aciertos de ${e.rondas}</p>
      <button type="button" id="otra">Volver a jugar</button>
    `;
    contenedor.querySelector("#otra").addEventListener("click", Juego.reiniciar);
    contenedor.querySelector("h2").focus();
  });
})();
