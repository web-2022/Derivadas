/* Gráficos con ejes numerados y puntos rotulados.
   graf({x:[min,max], y:[min,max], px, py: separación de números, f:[[función,color,desde,hasta]],
         r:[[pendiente,x,y,color,rótulo,rx,ry]] rectas, s:[[x1,y1,x2,y2,color,rótulo,rx,ry,punteado]] segmentos,
         p:[[x,y,rótulo,dx,dy,color,hueco]] puntos, b:[[x,y,rótuloX,rótuloY]] bajadas a los ejes, t:[[x,y,texto,color]]}) */
{
const G = 'var(--link)', T = 'var(--ink)', V = 'var(--ok)', N = 'var(--bad)', M = 'var(--mut)';
const num = v => (Math.round(v * 100) / 100).toString().replace('-', '−').replace('.', ',');
let clip = 0;
window.graf = (o, W = 340, H = 300, id = '') => {
  const [x0, x1] = o.x, [y0, y1] = o.y, X = x => (x - x0) / (x1 - x0) * W, Y = y => H - (y - y0) / (y1 - y0) * H, k = 'c' + ++clip;
  const tx = (x, y, s, c, a = 'middle', w = 700) => `<text x="${Math.max(4, Math.min(W - 4, x))}" y="${Math.max(14, Math.min(H - 5, y))}" fill="${c}" text-anchor="${x > W - 30 ? 'end' : x < 30 && a === 'middle' ? 'start' : a}" font-weight="${w}">${s}</text>`;
  let g = '', t = '', d = '';
  const ox = Math.max(0, Math.min(W, X(0))), oy = Math.max(0, Math.min(H, Y(0)));
  if (!o.libre) {
    const px = o.px || 1, py = o.py || 1, usx = (o.b || []).map(b => b[0]), usy = (o.b || []).filter(b => b[3]).map(b => b[1]);
    for (let v = Math.ceil(x0 / px) * px; v < x1; v += px) { g += `<path d="M${X(v)} 0V${H}" stroke="var(--line)"/>`; if (Math.abs(v) > 1e-9 && !usx.some(u => Math.abs(X(u) - X(v)) < 34)) t += tx(X(v), oy + 17, o.nx ? o.nx(v) : num(v), M, 'middle', 500); }
    for (let v = Math.ceil(y0 / py) * py; v < y1; v += py) { g += `<path d="M0 ${Y(v)}H${W}" stroke="var(--line)"/>`; if (Math.abs(v) > 1e-9 && !usy.some(u => Math.abs(Y(u) - Y(v)) < 16)) t += tx(ox - 6, Y(v) + 5, num(v), M, 'end', 500); }
    g += `<path d="M0 ${oy}H${W}M${ox} 0V${H}" stroke="${M}" stroke-width="2"/>`;
    t += tx(W - 6, oy - 7, 'eje x', M, 'end', 500) + tx(ox + 6, 14, 'eje y', M, 'start', 500);
  }
  for (const [f, c = T, a = x0, b = x1] of o.f || []) { let p = ''; for (let i = 0; i <= 160; i++) { const x = a + (b - a) * i / 160, y = f(x); if (isFinite(y)) p += (p ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Math.max(-2000, Math.min(2000, Y(y))).toFixed(1); } d += `<path d="${p}" fill="none" stroke="${c}" stroke-width="3"/>`; }
  for (const [f, a, b, c = T] of o.c || []) { let p = ''; for (let i = 0; i <= 160; i++) { const [x, y] = f(a + (b - a) * i / 160); p += (p ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1); } d += `<path d="${p}" fill="none" stroke="${c}" stroke-width="3"/>`; }
  for (const [m, x, y, c, s, rx, ry, dash] of o.r || []) { d += `<path d="M${X(x0)} ${Y(y + m * (x0 - x))}L${X(x1)} ${Y(y + m * (x1 - x))}" stroke="${c}" stroke-width="3" ${dash ? 'stroke-dasharray="7 5"' : ''}/>`; if (s) t += tx(X(rx), Y(ry), s, c); }
  for (const [x, y, lx, ly] of o.b || []) { d += `<path d="M${X(x)} ${oy}V${Y(y)}${ly ? `H${ox}` : ''}" stroke="${G}" stroke-width="1.500" stroke-dasharray="4 4" fill="none"/>`; if (lx) t += tx(X(x), oy + 18, lx, G); if (ly) t += tx(ox - 6, Y(y) + 5, ly, G, X(0) > 60 ? 'end' : 'start'); }
  for (const [a, b, x, y, c, s, rx, ry, dash] of o.s || []) { d += `<path d="M${X(a)} ${Y(b)}L${X(x)} ${Y(y)}" stroke="${c}" stroke-width="4" ${dash ? 'stroke-dasharray="6 5"' : ''}/>`; if (s) t += tx(X(rx), Y(ry), s, c); }
  for (const [x, y, s, dx = 10, dy = -10, c = G, h] of o.p || []) { d += `<circle cx="${X(x)}" cy="${Y(y)}" r="6" fill="${h ? 'var(--bg)' : c}" stroke="${c}" stroke-width="3"/>`; if (s) t += tx(X(x) + dx, Y(y) + dy, s, c, dx < 0 ? 'end' : dx ? 'start' : 'middle'); }
  for (const [x, y, s, c = T] of o.t || []) t += tx(X(x), Y(y), s, c);
  return `<svg class="gr" ${id ? `id="${id}"` : ''} viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.d || 'Gráfico'}"><defs><clipPath id="${k}"><rect width="${W}" height="${H}"/></clipPath></defs><g clip-path="url(#${k})">${g}${d}</g><g class="gt">${t}</g></svg>`;
};
const q = x => x * x, cu = x => x ** 3 - 3 * x;
const sec = h => { const b = 1 + h, y = b * b, m = 2 + h; return { d: `Curva x al cuadrado, P(1,1), Q(${num(b)}, ${num(y)}) y la secante de pendiente ${num(m)}`, x: [-1.2, 4], y: [-1.6, 10], py: 2, f: [[q]], r: [[m, 1, 1, N, 'secante: pendiente ' + num(m), 1.1, 7.2, 1]],
  s: [[1, 1, b, 1, V, 'avanza h = ' + num(h), h > 1 ? 2.05 : 2.35, .25], [b, 1, b, y, 'var(--az)', 'sube ' + num(y - 1), h > 1 ? 2.5 : b + .65, h > 1 ? 2.7 : (1 + y) / 2 - .2]],
  p: [[1, 1, 'P(1; 1)', -10, -8], [b, y, `Q(${num(b)}; ${num(y)})`, h > 1.5 ? -12 : -12, -8, N]], b: h < 1 ? [[1, 1, 'a = 1']] : [[1, 1, 'a = 1'], [b, 1, 'a + h = ' + num(b)]] }; };
const FG = {
  punto: { d: 'Curva x al cuadrado con el punto P(1,1); a es 1 en el eje x', x: [-2.4, 2.8], y: [-1, 6], f: [[q]], t: [[1.25, 5.1, 'f(x) = x²']], p: [[1, 1, 'P(1; 1)', 12, 4]], b: [[1, 1, 'a = 1', 'f(a) = 1']] },
  pend: { d: 'Recta que avanza 2 y sube 4', x: [-1, 4], y: [-1, 7], f: [[x => 1 + 2 * x]], s: [[0, 1, 2, 1, V, 'avanza 2', 1, .45], [2, 1, 2, 5, 'var(--az)', 'sube 4', 2.600, 2.800]], p: [[0, 1, '(0; 1)', 12, -6], [2, 5, '(2; 5)', 12, 6]] },
  sec2: sec(2), sec1: sec(1), sec05: sec(.5),
  tang: { d: 'Tangente de pendiente 2 en P(1,1)', x: [-1.2, 4], y: [-1.6, 10], py: 2, f: [[q]], r: [[2, 1, 1, G, 'tangente: pendiente 2', 2.68, 1.3]], p: [[1, 1, 'P(1; 1)', -10, -8]], b: [[1, 1, 'a = 1']], t: [[2.400, 8.600, 'f(x) = x²']] },
  partes: { d: 'Secante con las partes de la fórmula', libre: 1, x: [0, 6.2], y: [-.6, 5], f: [[x => .55 + .22 * x * x, T, .2, 4.500]], s: [[1.200, .867, 3.800, .867, V, 'avanza: h', 2.500, .5], [3.800, .867, 3.800, 3.727, 'var(--az)', 'sube:', 5.05, 2.450], [0, 0, 6.2, 0, M], [1.200, .867, 3.800, 3.727, N]], p: [[1.200, .867, 'P', -8, -10], [3.800, 3.727, 'Q', -10, -8, N]], b: [[1.200, .867, 'a'], [3.800, .867, 'a + h']], t: [[1.900, 4.600, 'pendiente = sube ÷ avanza', N], [5.05, 2.050, 'f(a+h) − f(a)', 'var(--az)']] },
  abs: { d: 'Valor absoluto, con pendientes −1 y 1 a cada lado de 0', x: [-3, 3], y: [-1, 4], f: [[x => -x, N, -3, 0], [x => x, V, 0, 3]], p: [[0, 0, 'a = 0', 0, 20]], t: [[-1.450, 2.900, 'baja: −1', N], [1.450, 2.900, 'sube: 1', V]] },
  salto: { d: 'Función con un salto en x = 1', x: [-1.5, 3.5], y: [-1, 5], f: [[q, T, -1.5, 1], [x => x + 1, N, 1, 3.5]], p: [[1, 1, 'llega a 1', 12, 6, T], [1, 2, 'empieza en 2', -12, -4, N, 1]], b: [[1, 1, '1']] },
  suave: { d: 'x al cuadrado unida suavemente con 2x − 1', x: [-1.5, 3.5], y: [-1, 5], f: [[q, T, -1.5, 1], [x => 2 * x - 1, V, 1, 3.5]], p: [[1, 1, '(1; 1)', 12, 8]], t: [[-.7, 1.600, 'x²'], [2.750, 3.300, '2x − 1', V]] },
  rect: { d: 'Rectángulo de lados f y g con dos franjas nuevas', libre: 1, x: [0, 10], y: [0, 9], h: 1, s: [[1, 1.500, 7, 1.500, T, 'f', 4, .6], [1, 1.500, 1, 6, T, 'g', .5, 3.600], [7, 1.500, 7, 6, T], [1, 6, 7, 6, T], [1, 7, 7, 7, V], [1, 6, 1, 7, V], [7, 6, 7, 7, V], [7, 1.500, 8.200, 1.500, N], [8.200, 1.500, 8.200, 6, N], [7, 6, 8.200, 6, N]], t: [[4, 3.500, 'área f · g'], [4, 6.300, 'franja f · g′', V], [8.300, 7.800, 'franja f′ · g', N], [8.300, 7.150, '↓', N]] },
  seno: { d: 'Seno con pendientes 1, 0 y −1', x: [-1, 4.400], y: [-1.6, 1.900], px: Math.PI / 2, py: 1, nx: v => ({ 1: 'π/2', 2: 'π' })[Math.round(v / Math.PI * 2)] || '', f: [[Math.sin]], s: [[-.6, -.6, .6, .6, V, 'pendiente 1', .95, -.45], [.97, 1, 2.170, 1, G, 'pendiente 0', 1.570, 1.250], [2.540, .6, 3.740, -.6, N, 'pendiente −1', 3.350, -1.1]], p: [[0, 0, ''], [Math.PI / 2, 1, ''], [Math.PI, 0, '']] },
  flujo: { d: 'x entra, se calcula 3x+1 y luego se eleva al cuadrado', libre: 1, x: [0, 10], y: [0, 4], h: 1, s: [[.9, 2, 1.900, 2, M], [5.100, 2, 5.900, 2, M], [2, 1, 5, 1, V], [2, 3, 5, 3, V], [2, 1, 2, 3, V], [5, 1, 5, 3, V], [6, 1, 9, 1, G], [6, 3, 9, 3, G], [6, 1, 6, 3, G], [9, 1, 9, 3, G]], t: [[.4, 1.850, 'x'], [3.500, 1.850, '3x + 1', V], [7.500, 1.850, '( )²', G], [3.500, 3.400, 'adentro', V], [7.500, 3.400, 'afuera', G]] },
  expo: { d: 'Exponencial: pendiente igual a la altura', x: [-2.2, 2.200], y: [-1, 6], f: [[Math.exp]], r: [[1, 0, 1, V], [Math.E, 1, Math.E, G]], p: [[0, 1, 'altura 1, pendiente 1', -10, -12, V], [1, Math.E, 'altura 2,72', -12, -4], [1, Math.E, '']], t: [[-1.050, 3.600, 'pendiente 2,72', G]] },
  inversa: { d: 'x al cuadrado y raíz de x con pendientes 4 y 1/4', x: [-.9, 6], y: [-.8, 6], f: [[q, G, 0, 3], [Math.sqrt, V, 0, 6]], r: [[1, 0, 0, M, '', 0, 0, 1]], p: [[2, 4, '(2; 4) pendiente 4', 10, 4], [4, 2, '(4; 2)', 0, -14, V]], t: [[4.500, 1.250, 'pendiente 1/4', V], [1.050, 5, 'y = x²', G], [5.200, 2.900, 'y = √x', V], [5.150, 5.650, 'espejo', M]] },
  circ: { d: 'Circunferencia de radio 5 con tangente en (3,4)', x: [-6.600, 8], y: [-6, 7], px: 2, py: 2, c: [[t => [5 * Math.cos(t), 5 * Math.sin(t)], 0, 6.284]], r: [[-.75, 3, 4, G]], s: [[0, 0, 3, 4, V, 'radio 5', .3, 2.600, 1]], p: [[3, 4, '(3; 4)', 12, -6]], t: [[5.300, -5.200, 'x² + y² = 25'], [6.2, 3.3, 'baja: −3/4', G]] },
  param: { d: 'Trayectoria con t = 0, 1, 2', x: [-1, 7], y: [-3.600, 6], py: 2, c: [[t => [t * t, t ** 3 - 3 * t], 0, 2.450]], r: [[2.250, 4, 2, G, 'pendiente 9/4', 3.700, 5.100]], p: [[0, 0, 't = 0', 10, -8, T], [1, -2, 't = 1', 0, 22, T], [4, 2, 't = 2 (4; 2)', 12, 8]] },
  normal: { d: 'Tangente y normal a x al cuadrado en (1,1)', x: [-2.2, 3.800], y: [-1.6, 4.200], f: [[q]], r: [[2, 1, 1, G, 'tangente', 3.1, 3.2], [-.5, 1, 1, V, 'normal', 2.950, .4]], p: [[1, 1, '(1; 1)', 14, 4]], b: [[1, 1, 'a = 1']], t: [[-1.500, 3.600, 'x²']] },
  exter: { d: 'Dos tangentes a x al cuadrado desde (1,−3)', x: [-3, 4.600], y: [-5, 11], py: 2, f: [[q]], r: [[6, 3, 9, G], [-2, -1, 1, V]], p: [[1, -3, 'dato (1; −3)', 14, 6, N], [3, 9, 'a = 3', -12, 0], [-1, 1, 'a = −1', -12, 4, V]] },
  angulo: { d: 'x al cuadrado y x al cubo se cruzan en (1,1)', x: [-.4, 2], y: [-.5, 3.400], px: .5, py: 1, f: [[q, T], [x => x ** 3, M]], r: [[2, 1, 1, G, 'pendiente 2', 1.66, 1.4], [3, 1, 1, V, 'pendiente 3', 1, 3]], p: [[1, 1, '(1; 1)', 12, 14]] },
  escalera: { d: 'Escalera de 5 m, base 3 y altura 4', libre: 1, x: [-1.300, 5.500], y: [-1.100, 5], s: [[0, 0, 0, 4.800, M, 'pared', -.55, 4.500], [0, 0, 5.300, 0, M], [3, 0, 0, 4, G, 'escalera 5 m', 2.700, 2.500], [0, 0, 3, 0, V], [0, 0, 0, 4, 'var(--az)']], p: [[3, 0, ''], [0, 4, '']], t: [[1.400, -.6, 'x = 3 m', V], [-.62, 1.900, 'y = 4', 'var(--az)'], [4.400, .3, 'sale 1 m/s →', V], [.75, 4.250, '↓ ¿?', 'var(--az)']] },
  cono: { d: 'Cono de agua dentro del tanque', libre: 1, x: [-6, 8.500], y: [-1, 14], s: [[0, 0, -4, 12, T], [0, 0, 4, 12, T], [-4, 12, 4, 12, T], [0, 12, 4, 12, N, 'radio 4', 2, 12.600], [0, 0, 0, 6, 'var(--az)', 'h', -.55, 3.600], [0, 6, 2, 6, V, 'r', 1, 6.500], [-2, 6, 2, 6, 'var(--az)', '', 0, 0, 1], [5.500, 0, 5.500, 12, N, 'altura 12', 7.1, 6]], t: [[-3.500, 5.500, 'agua', 'var(--az)']] },
  rolle: { d: 'Parábola con f(0) = f(4) = 5 y tangente horizontal en c = 2', x: [-1, 5.200], y: [-1.200, 7], f: [[x => x * x - 4 * x + 5]], s: [[1, 1, 3, 1, G, 'pendiente 0', 2, .3]], r: [[0, 0, 5, M, '', 0, 0, 1]], p: [[0, 5, 'inicio', 10, -10, V], [4, 5, 'final', -14, -10, V], [2, 1, '', 0, 0]], b: [[2, 1, 'c = 2'], [4, 5, 'b = 4']], t: [[.5, -.5, 'a = 0', G]] },
  tvm: { d: 'Secante de A(0,0) a B(2,4) y tangente paralela en c = 1', x: [-1, 3], y: [-1.200, 5.500], f: [[q]], r: [[2, 0, 0, N, 'A–B: pendiente 2', .55, 4.500, 1], [2, 1, 1, G, 'tangente', 2.55, 2]], p: [[0, 0, 'A', -10, -8, N], [2, 4, 'B(2; 4)', 12, 6, N], [1, 1, '', 0, 0]], b: [[1, 1, 'c = 1'], [2, 4, 'b = 2']], t: [[-.55, -.75, 'a = 0', G]] },
  extre: { d: 'x³ − 3x: sube, baja y sube', x: [-2.600, 2.600], y: [-3.600, 3.600], f: [[cu, V, -2.600, -1], [cu, N, -1, 1], [cu, V, 1, 2.600]], p: [[-1, 2, 'cima (−1; 2)', 0, -14], [1, -2, 'valle (1; −2)', 0, 24]], t: [[-2.15, 1.2, 'sube', V], [.75, .5, 'baja', N], [2.22, .75, 'sube', V]] },
  conca: { d: 'x³ − 3x: paraguas y luego taza', x: [-2.600, 2.600], y: [-3.600, 3.600], f: [[cu, N, -2.600, 0], [cu, V, 0, 2.600]], p: [[0, 0, 'inflexión (0; 0)', 12, -10]], t: [[-1, 2.700, 'paraguas: f″ < 0', N], [1.100, -2.700, 'taza: f″ > 0', V]] },
  absol: { d: 'x³ − 3x + 1 entre 0 y 3', x: [-.7, 4], y: [-4, 21], py: 5, f: [[x => cu(x) + 1, T, 0, 3]], p: [[0, 1, 'inicio: 1', 8, -12, M], [1, -1, 'mínimo: −1', 10, 26, N], [3, 19, 'máximo: 19', -12, 4, V]] },
  cerca: { d: 'Terreno junto a un río con lados x y 200 − 2x', libre: 1, x: [0, 10], y: [0, 7], h: 1, s: [[.5, 5.800, 9.500, 5.800, 'var(--az)', 'río (sin malla)', 5, 6.200], [2, 5.700, 2, 1.500, G, 'x', 1.500, 3.500], [8, 5.700, 8, 1.500, G, 'x', 8.500, 3.500], [2, 1.500, 8, 1.500, G, '200 − 2x', 5, .7]], t: [[5, 3.500, 'área = x(200 − 2x)']] }
};
window.fig = n => FG[n] ? `<figure>${graf(FG[n], 340, FG[n].h ? 220 : 300)}</figure>` : '';
window.FIGS = FG; window.numero = num;
}
