# Mate1

App web para aprender derivadas a nivel de primer ciclo de ingeniería.

- 12 unidades. Cada una: teoría desde cero (una idea por pantalla) con sus ejemplos dentro, 5 ejercicios resueltos y práctica con alternativas (157 ejercicios en total)
- Fórmulas para memorizar marcadas como tales y pistas que explican el porqué
- Solución paso a paso y teoría recomendada según el error
- Simulacro con nota sobre 20, flashcards con repetición espaciada, relámpago, parejas, caza del error y laboratorio de secante y tangente

## Cómo usarla

Es HTML, CSS y JavaScript sin compilación. Es una PWA: publicada con HTTPS (por ejemplo, GitHub Pages) se instala en el celular y funciona sin internet después de la primera visita. No carga código ni fuentes de servidores externos; KaTeX y la tipografía Figtree están en `vendor/` con sus licencias.

Para probarla en tu equipo: `python3 -m http.server` y abre `http://localhost:8000`.

## Archivos

| Archivo | Contenido |
| --- | --- |
| `index.html` | Estructura y estilos |
| `app.js` | Lógica, vistas y avance |
| `contenido.js` | Resúmenes, ejercicios y flashcards |
| `lecciones.js` | Explicación desde cero de cada tema, paso a paso |
| `ejemplos.js` | 73 ejemplos (dentro de la teoría) y 60 ejercicios resueltos, de cero a nivel práctica |
| `pistas.js` | Objetivo y porqué de cada ejercicio |
| `figuras.js` | Gráficos con ejes y puntos rotulados |
| `formulas.js` | Fórmula que se aplica en cada paso |
| `graficos.js` | Gráfico y significado de cada ejemplo y ejercicio |
| `practica1.js` | Más ejercicios de Definición, Reglas y Cadena, con su pista y su gráfico |
| `repaso.js` | Resumen de lo que hay que saber en cada tema, con sus gráficas base |
| `lecturas.js`, `voz.js` | Cómo se lee cada fórmula y el audio en 4 velocidades |
| `clase.js`, `profesor/hoja-de-clase.gs` | Modo clase: el alumno acepta compartir su avance con la hoja de Google de su profesor |
| `pwa.js`, `sw.js`, `manifest.webmanifest` | Instalación y modo sin conexión |
| `vendor/`, `icons/` | KaTeX, tipografía e íconos |

Para agregar ejercicios edita `contenido.js`; el formato está explicado al inicio del archivo. En cada ejercicio, `A` es la alternativa correcta y `X` son las incorrectas, con la explicación del error después de `~`. La app las mezcla al mostrarlas.

## Avance

Fuera de Claude, el avance se guarda solo en el navegador (`localStorage`) y no se comparte entre equipos.

## Modo clase

Está apagado mientras `HOJA` esté vacío en `clase.js`. Para activarlo:

1. Crea una hoja de cálculo de Google y abre Extensiones, Apps Script.
2. Pega `profesor/hoja-de-clase.gs`, cambia `CODIGOS` por tu código y ejecuta `preparar` una vez. No subas tu código a este repositorio.
3. Implementa como aplicación web: ejecutar como tú, acceso para cualquier usuario.
4. Copia la dirección que termina en `/exec` en `HOJA` y sube el número de `VERSION` en `sw.js`.

El alumno se une en Avance o con el enlace `?clase=CODIGO`. Solo se envía el avance de quien acepta, y puede borrar su fila cuando quiera.
