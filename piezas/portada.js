/*
 * PIEZA 1 · PORTADA (escuadra 1)
 *
 * Esto es una versión PROVISIONAL para que las demás escuadras puedan probar
 * el juego. Vuestra tarea es cambiarla por la portada de verdad: mirad la
 * tarea «Pieza 1 · Portada» en GitHub y el wireframe de Figma.
 *
 * Solo tocáis este archivo y portada.css.
 */
(function () {
  const contenedor = document.getElementById("portada");

  contenedor.innerHTML = `
    <h1 id="titulo-portada">¿Pasa o no pasa?</h1>
    <p class="pendiente">Portada provisional · la hace la escuadra 1</p>
    <button type="button" id="jugar">Jugar</button>
  `;

  contenedor.querySelector("#jugar").addEventListener("click", () => {
    Juego.empezar("normal");
  });

  Juego.al("pantalla", (pantalla) => {
    if (pantalla === "portada") contenedor.querySelector("button").focus();
  });
})();
