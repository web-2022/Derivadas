# Tangente: derivadas para Mate 1

App web para aprender derivadas a nivel de primer ciclo de ingeniería.

- 12 unidades con teoría, ejemplos resueltos y 91 ejercicios con alternativas
- Solución paso a paso y teoría recomendada según el error
- Simulacro con nota sobre 20, flashcards con repetición espaciada, relámpago, parejas, caza del error y laboratorio de secante y tangente

## Cómo usarla

Es HTML, CSS y JavaScript sin compilación. Es una PWA: publicada con HTTPS (por ejemplo, GitHub Pages) se instala en el celular y funciona sin internet después de la primera visita. No carga nada de servidores externos; KaTeX y la tipografía Figtree están en `vendor/` con sus licencias.

Para probarla en tu equipo: `python3 -m http.server` y abre `http://localhost:8000`.

## Archivos

| Archivo | Contenido |
| --- | --- |
| `index.html` | Estructura y estilos |
| `app.js` | Lógica, vistas y avance |
| `contenido.js` | Teoría, ejemplos, ejercicios y flashcards |
| `lecciones.js` | Explicación desde cero de cada tema, paso a paso |
| `figuras.js` | Gráficos con ejes y puntos rotulados |
| `pwa.js`, `sw.js`, `manifest.webmanifest` | Instalación y modo sin conexión |
| `vendor/`, `icons/` | KaTeX, tipografía e íconos |

Para agregar ejercicios edita `contenido.js`; el formato está explicado al inicio del archivo. En cada ejercicio, `A` es la alternativa correcta y `X` son las incorrectas, con la explicación del error después de `~`. La app las mezcla al mostrarlas.

## Avance

Fuera de Claude, el avance se guarda solo en el navegador (`localStorage`) y no se comparte entre equipos.
