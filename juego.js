/*
 * El motor del juego «¿Pasa o no pasa?».
 *
 * Es de todo el equipo: no lo cambies en tu pieza. Si necesitas algo nuevo
 * del motor, díselo a tu capitana o a Carlos.
 *
 * Cómo se usa desde una pieza (lo tiene todo window.Juego):
 *
 *   Juego.estado               → los datos de la partida (puntos, racha, ronda…)
 *   Juego.al("evento", fn)     → escuchar un evento
 *   Juego.empezar(dificultad)  → empieza una partida: "facil", "normal" o "dificil"
 *   Juego.responder(cree)      → la persona responde: true = «Pasa», false = «No pasa»
 *   Juego.siguiente()          → pasa a la siguiente ronda (o al final)
 *   Juego.reiniciar()          → vuelve a la portada
 *   Juego.anunciar("texto")    → lo lee el lector de pantalla
 *   Juego.contraste(a, b)      → contraste entre dos colores, por ejemplo 4.6
 *
 * Eventos que puedes escuchar:
 *
 *   "pantalla"   → cambia la pantalla: "portada", "partida" o "final"
 *   "ronda"      → hay una pareja nueva: { texto, fondo, contraste, pasa, numero }
 *   "respuesta"  → alguien ha respondido: { acierto, contraste, pasa, puntos }
 *   "cambio"     → ha cambiado el marcador (puntos, racha, tiempo…)
 */
(function () {
  const RONDAS = 10;
  const MINIMO = 4.5; // Contraste mínimo para texto normal (WCAG 1.4.3, nivel AA)

  const oyentes = {};

  const estado = {
    pantalla: "portada",
    dificultad: "normal",
    ronda: 0, // número de la ronda actual (1…10)
    rondas: RONDAS,
    pareja: null, // { texto, fondo, contraste, pasa, numero }
    respondida: false,
    puntos: 0,
    aciertos: 0,
    fallos: 0,
    racha: 0,
    mejorRacha: 0,
    inicio: null, // momento en el que empezó la partida (milisegundos)
    segundos: 0, // segundos que lleva la partida
  };

  let reloj = null;

  function al(evento, fn) {
    (oyentes[evento] = oyentes[evento] || []).push(fn);
  }

  function emitir(evento, datos) {
    (oyentes[evento] || []).forEach((fn) => fn(datos));
  }

  function anunciar(texto) {
    const region = document.getElementById("anuncios");
    region.textContent = "";
    // Un respiro para que el lector detecte el cambio aunque el texto se repita.
    setTimeout(() => (region.textContent = texto), 50);
  }

  // --- Contraste (fórmula de WCAG 2) -------------------------------------

  function luminancia(hex) {
    const canal = (i) => {
      const c = parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) / 255;
      return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * canal(0) + 0.7152 * canal(1) + 0.0722 * canal(2);
  }

  function contraste(a, b) {
    const l1 = luminancia(a);
    const l2 = luminancia(b);
    const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    return Math.round(ratio * 100) / 100;
  }

  // --- Parejas de colores -------------------------------------------------

  function colorAlAzar() {
    const n = Math.floor(Math.random() * 0xffffff);
    return "#" + n.toString(16).padStart(6, "0").toUpperCase();
  }

  // Cuanto más difícil, más cerca de 4,5 está el contraste.
  const RANGOS = {
    facil: (r) => r < 2.5 || r > 9,
    normal: (r) => (r > 2.5 && r < 3.8) || (r > 5.2 && r < 8),
    dificil: (r) => r > 3.6 && r < 5.6 && Math.abs(r - MINIMO) > 0.05,
  };

  function nuevaPareja() {
    const vale = RANGOS[estado.dificultad] || RANGOS.normal;
    for (let i = 0; i < 5000; i++) {
      const texto = colorAlAzar();
      const fondo = colorAlAzar();
      const r = contraste(texto, fondo);
      if (vale(r)) return { texto, fondo, contraste: r, pasa: r >= MINIMO };
    }
    return { texto: "#161616", fondo: "#FFFFFF", contraste: 18.1, pasa: true };
  }

  // --- Pantallas ------------------------------------------------------------

  function ir(pantalla) {
    estado.pantalla = pantalla;
    ["portada", "partida", "final"].forEach((id) => {
      document.getElementById(id).hidden = id !== pantalla;
    });
    emitir("pantalla", pantalla);
  }

  // --- Partida -----------------------------------------------------------------

  function empezar(dificultad) {
    estado.dificultad = dificultad || "normal";
    estado.ronda = 0;
    estado.puntos = 0;
    estado.aciertos = 0;
    estado.fallos = 0;
    estado.racha = 0;
    estado.mejorRacha = 0;
    estado.inicio = Date.now();
    estado.segundos = 0;
    clearInterval(reloj);
    reloj = setInterval(() => {
      estado.segundos = Math.floor((Date.now() - estado.inicio) / 1000);
      emitir("cambio", estado);
    }, 1000);
    ir("partida");
    siguiente();
  }

  function siguiente() {
    if (estado.ronda >= estado.rondas) return terminar();
    estado.ronda += 1;
    estado.pareja = { ...nuevaPareja(), numero: estado.ronda };
    estado.respondida = false;
    emitir("ronda", estado.pareja);
    emitir("cambio", estado);
  }

  function responder(cree) {
    if (!estado.pareja || estado.respondida) return null;
    estado.respondida = true;
    const acierto = cree === estado.pareja.pasa;
    let puntos = 0;
    if (acierto) {
      estado.aciertos += 1;
      estado.racha += 1;
      estado.mejorRacha = Math.max(estado.mejorRacha, estado.racha);
      puntos = 10 + (estado.racha - 1) * 5; // las rachas dan puntos extra
      estado.puntos += puntos;
    } else {
      estado.fallos += 1;
      estado.racha = 0;
    }
    const resultado = {
      acierto,
      contraste: estado.pareja.contraste,
      pasa: estado.pareja.pasa,
      puntos,
    };
    emitir("respuesta", resultado);
    emitir("cambio", estado);
    return resultado;
  }

  function terminar() {
    clearInterval(reloj);
    estado.segundos = Math.floor((Date.now() - estado.inicio) / 1000);
    ir("final");
  }

  function reiniciar() {
    clearInterval(reloj);
    ir("portada");
  }

  function arrancar() {
    ir("portada");
  }

  window.Juego = {
    estado,
    al,
    empezar,
    responder,
    siguiente,
    reiniciar,
    anunciar,
    contraste,
    arrancar,
    MINIMO,
  };
})();
