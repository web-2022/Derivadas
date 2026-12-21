# Tangente: derivadas para Mate 1

App web para aprender derivadas a nivel de primer ciclo de ingeniería.

- 12 unidades con teoría, ejemplos resueltos y 91 ejercicios con alternativas
- Solución paso a paso y teoría recomendada según el error
- Simulacro con nota sobre 20, flashcards con repetición espaciada, relámpago, parejas, caza del error y laboratorio de secante y tangente

## Cómo usarla

Es HTML, CSS y JavaScript sin compilación. Abre `index.html` en el navegador. Necesita internet para cargar KaTeX (fórmulas) y la tipografía.

## Archivos

| Archivo | Contenido |
| --- | --- |
| `index.html` | Estructura y estilos |
| `app.js` | Lógica, vistas y avance |
| `contenido.js` | Teoría, ejemplos, ejercicios y flashcards |

Para agregar ejercicios edita `contenido.js`; el formato está explicado al inicio del archivo. En cada ejercicio, `A` es la alternativa correcta y `X` son las incorrectas, con la explicación del error después de `~`. La app las mezcla al mostrarlas.

## Avance

Fuera de Claude, el avance se guarda solo en el navegador (`localStorage`) y no se comparte entre equipos.
