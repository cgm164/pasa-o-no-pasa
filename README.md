# ¿Pasa o no pasa?

![Wireframe de la partida: marcador arriba, un texto sobre un fondo de color y los botones «Pasa» y «No pasa»](wireframes/2-partida.png)

El juego del contraste, hecho entre toda la clase en la tutoría del módulo 7 del
intensivo de Diseño accesible de weAAAre.

Aparece un texto sobre un fondo. Tienes que decidir rápido si el contraste
**pasa** (4,5:1 o más, lo mínimo para texto normal según WCAG) o **no pasa**.
Diez rondas, puntos por acierto y puntos extra por racha.

- **Juego publicado:** se actualiza solo cada vez que se fusiona una pull request.
- **Wireframes:** en la carpeta [`wireframes/`](wireframes/), uno por pantalla.
  Claude Code también los puede mirar: dile «mira wireframes/2-partida.png».

## Cómo trabajamos

Somos un equipo de cuatro escuadras. Cada escuadra hace **una pieza** del
juego, en paralelo, sin pisarse:

| Escuadra | Pieza | Archivos que toca |
|---|---|---|
| 1 | Portada | `piezas/portada.js` y `piezas/portada.css` |
| 2 | Ronda | `piezas/ronda.js` y `piezas/ronda.css` |
| 3 | Marcador | `piezas/marcador.js` y `piezas/marcador.css` |
| 4 | Final | `piezas/final.js` y `piezas/final.css` |

Las reglas para no bloquearnos:

1. **Cada escuadra solo toca sus dos archivos.** `index.html`, `juego.js` y
   `estilos.css` son de todo el equipo: si necesitas cambiarlos, díselo a Carlos.
2. **Cada pieza ya tiene una versión provisional** que funciona. Así podéis
   probar la vuestra aunque las demás no estén terminadas.
3. **Una rama por escuadra**, con el nombre de la pieza: `portada`, `ronda`,
   `marcador` o `final`.
4. **Pull requests pequeñas.** Mejor dos PR cortas que una enorme. Cada PR la
   revisa alguien de otra escuadra con la vista previa de Vercel, y Carlos la
   fusiona.

## Hoja de ruta

| Hito | Tiempo | Qué tiene que estar |
|---|---|---|
| 1 · Que se pueda jugar | 40 min | Cada pieza hecha según su tarea y su wireframe, y fusionada en `main` |
| 2 · El giro | 30 min | La clase vota un giro para el juego y cada escuadra hace su parte |
| 3 · Accesible de verdad | 15 min | Todo se juega solo con teclado y el lector de pantalla entiende lo que pasa |

Ideas de giro para votar en el hito 2:

- **Arréglalo:** si no pasa, mueves un control hasta que pase.
- **Supervivencia:** tres vidas y cada vez más difícil.
- **Contrarreloj:** cinco segundos por ronda.
- **Texto grande:** algunas rondas con texto grande, que solo necesita 3:1.

## Paso a paso para la piloto de cada escuadra

1. Acepta la invitación al repositorio que te llega por correo de GitHub.
2. En la terminal, en tu carpeta de proyectos:

   ```bash
   git clone https://github.com/cgm164/pasa-o-no-pasa.git
   cd pasa-o-no-pasa
   git switch -c portada
   ```

   (Cambia `portada` por el nombre de tu pieza).
3. Abre el juego: `open index.html` (en Windows, `start index.html`).
4. Abre Claude Code con `claude` y pega la petición de vuestra tarea de GitHub.
5. Probad la pieza en el navegador, también con el teclado.
6. Pide a Claude Code: «Haz un commit con mi pieza». Después:

   ```bash
   git push -u origin portada
   ```

7. En GitHub, abre la pull request y pega el enlace en el chat de la clase.

## Cómo funciona por dentro

No hace falta entenderlo, pero Claude Code lo leerá. El motor está en
`juego.js` y cada pieza habla con él a través de `window.Juego`: escucha
eventos (`pantalla`, `ronda`, `respuesta`, `cambio`) y llama a acciones
(`empezar`, `responder`, `siguiente`, `reiniciar`, `anunciar`). Los detalles
están al principio de `juego.js`.
