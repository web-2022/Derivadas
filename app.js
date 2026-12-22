{
/* ---------- contenido ---------- */
const U = [], T = {}, P = {}, F = {}, RP = [], C = [];
{
  let u, o;
  for (const l of window.RAW.split('\n')) {
    if (!l) continue;
    const k = l[0] === '@' ? l.slice(0, 2) : l[0], f = l.slice(3).split(' :: ');
    if (k === '@U') U.push(u = { id: f[0], t: f[1], c: f[2], T: [], E: [], P: [], F: [] });
    else if (k === '@T') { o = T[f[0]] = { id: f[0], t: f[1], u, b: [], k: 'T' }; u.T.push(f[0]); }
    else if (k === '@E') { o = { q: f[0], s: [], k: 'E' }; u.E.push(o); }
    else if (k === '@P') { o = P[f[0]] = { id: f[0], n: +f[1], t: f[2].split(','), u, o: [], s: [], k: 'P' }; u.P.push(f[0]); }
    else if (k === '@F') { const id = u.id + '-' + u.F.length; u.F.push(id); F[id] = { a: f[0], b: f[1], u }; }
    else if (k === '@R') RP.push(f);
    else if (k === '@C') { o = { q: l.slice(3), s: [], k: 'C' }; C.push(o); }
    else if (o.k === 'T') o.b.push(l);
    else if (o.k === 'P') {
      const r = l.slice(2);
      if (k === 'Q') o.q = r; else if (k === 'S') o.s.push(r);
      else { const [a, ...w] = r.split(' ~ '); o.o.push([a, w.join(' ~ ')]); }
    }
    else if (k === '!') o.w = l.slice(2);
    else if (k === '>') o.a = l.slice(2);
    else if (k === 't') o.t = l.slice(2);
    else { if (k === '*') o.x = o.s.length; o.s.push(l.slice(2)); }
  }
}

for (const b of window.LEC.split('\n@G ').slice(1)) { const [id, ...l] = b.split('\n'); T[id].g = l.filter(x => x[0] === '+').map(x => x.slice(2).split(' :: ')); }

/* ---------- fórmulas ---------- */
const memo = {};
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const K = (s, d) => memo[(d ? 1 : 0) + s] ??= window.katex
  ? katex.renderToString(s, { displayMode: !!d, throwOnError: false, strict: false, macros: { '\\arcsen': '\\operatorname{arcsen}' } })
  : '<code>' + esc(s) + '</code>';
const M = s => s.split('$').map((x, i) => i % 2 ? K(x) : esc(x)).join('');

/* ---------- avance ---------- */
const KEY = 'tangente-v1';
const blank = () => ({ q: {}, f: {}, d: {}, r: {}, xp: 0, best: {}, sim: [], z: 0 });
const ls = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch { return null; } };
let S = { ...blank(), ...(ls(KEY) || {}) };
const day = (n = 0) => { const d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const merge = (a, b) => {
  if ((a.z || 0) !== (b.z || 0)) return a.z > b.z ? a : { ...blank(), ...b };
  const m = { ...blank(), z: a.z || 0, xp: Math.max(a.xp || 0, b.xp || 0), r: { ...b.r, ...a.r } };
  const each = (k, pick) => { for (const i of new Set([...Object.keys(a[k] || {}), ...Object.keys(b[k] || {})])) { const x = a[k]?.[i], y = b[k]?.[i]; m[k][i] = x === undefined ? y : y === undefined ? x : pick(x, y); } };
  each('q', (x, y) => x[0] + x[1] >= y[0] + y[1] ? x : y);
  each('f', (x, y) => x[1] >= y[1] ? x : y);
  each('d', Math.max); each('best', Math.max);
  m.sim = [...new Map([...(b.sim || []), ...(a.sim || [])].map(s => [s.ts, s])).values()].sort((x, y) => x.ts - y.ts).slice(-30);
  return m;
};
let ref = null, tm = 0, busy = false, again = false;
const push = async () => {
  if (!ref) return;
  if (busy) { again = true; return; }
  busy = true;
  try { await ref.set(JSON.parse(JSON.stringify(S))); } catch { /* queda guardado en este equipo */ }
  busy = false; if (again) { again = false; push(); }
};
const save = () => { ls(KEY, S); clearTimeout(tm); tm = setTimeout(push, 1500); };
const mark = (id, ok) => {
  const r = S.q[id] || [0, 0, 0]; S.q[id] = [r[0] + (ok ? 1 : 0), r[1] + (ok ? 0 : 1), ok ? 1 : 0];
  if (ok) S.xp += 10 * P[id].n; tick();
};
const tick = () => { S.d[day()] = (S.d[day()] || 0) + 1; save(); };
const done = u => u.P.filter(i => S.q[i]?.[2]).length;
const pct = u => Math.round(100 * done(u) / u.P.length);
const streak = () => { let n = 0, i = S.d[day()] ? 0 : -1; while (S.d[day(i)]) { n++; i--; } return n; };
const missed = () => Object.keys(S.q).filter(i => P[i] && !S.q[i][2]);
const weak = () => { const c = {}; for (const i of missed()) P[i].t.forEach((t, j) => c[t] = (c[t] || 0) + (j ? 1 : 2)); return Object.entries(c).sort((a, b) => b[1] - a[1]).map(x => x[0]); };
const next = () => U.find(u => pct(u) < 75) || U.find(u => pct(u) < 100) || U[0];
const due = (u) => Object.keys(F).filter(i => (!u || F[i].u.id === u) && (S.f[i]?.[1] || '') <= day());
const shuf = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- piezas ---------- */
const app = document.getElementById('app'), nav = document.getElementById('nav');
let V = { v: 'home', u: next().id }, G = ls(KEY + '-ses');
const $u = id => U.find(u => u.id === id);
const btn = (a, t, c = '', x = '') => `<button class="b ${c}" data-a="${a}" ${x}>${t}</button>`;
const LN = {};
const lesson = id => { const g = T[id].g; if (!g) return ''; const n = Math.min(LN[id] || 0, g.length - 1), [h, x, f] = g[n]; return `<div class="les" data-l="${id}"><div class="pt" aria-hidden="true">${g.map((_, i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</div><span class="mut sm">Paso ${n + 1} de ${g.length}</span><h4>${M(h)}</h4><p class="x">${M(x)}</p>${f ? fig(f) : ''}<div class="row">${n ? btn('les:' + id + ':' + (n - 1), 'Anterior') : ''}${n < g.length - 1 ? btn('les:' + id + ':' + (n + 1), 'Siguiente paso', 'p') : btn('les:' + id + ':0', 'Ver de nuevo')}</div></div>`; };
const theory = (id, h = 'h3') => { const t = T[id]; return `<${h}>${esc(t.t)}</${h}><div class="tc"><div class="tw"><div>` + lesson(id) + '</div><div>' + (t.g ? '<p><b>En resumen</b></p>' : '') + t.b.map(l => l[0] === '=' ? `<div class="fx x">${K(l.slice(2), 1)}</div>` : l[0] === '!' ? `<div class="trap x"><b>Cuidado:</b> ${M(l.slice(2))}</div>` : `<p class="x">${M(l)}</p>`).join('') + '</div></div></div>'; };
const steps = (s, n) => `<ol class="steps">${s.slice(0, n).map((x, i) => `<li><i>${i + 1}</i><div class="x">${M(x)}</div></li>`).join('')}</ol>`;
const logo = `<svg viewBox="0 0 32 32" fill="none" stroke-linecap="round" stroke-width="3" aria-hidden="true"><path d="M3 27C14 27 11 7 29 6" stroke="#fff"/><path d="M5 28 22 3" stroke="#ffd02e"/><circle cx="13" cy="16.300" r="3" fill="#ffd02e"/></svg>`;
const fy = t => 118 - 46 * Math.sin(t * 9.2 + .4) - 34 * t + 16 * Math.sin(t * 21);
const map = () => {
  const W = 1180, H = 262, x = i => 62 + i * (W - 124) / (U.length - 1), y = p => fy(p / W), si = U.findIndex(u => u.id === V.u);
  let d = ''; for (let p = 0; p <= W; p += 6) d += (p ? 'L' : 'M') + p + ' ' + y(p).toFixed(1);
  const a = x(si), m = (y(a + 1) - y(a - 1)) / 2, dx = 120 / Math.hypot(1, m), base = 214;
  return `<div class="map" id="map"><svg viewBox="0 0 ${W} ${H}" role="group" aria-label="Ruta de unidades">
<path d="${d}L${W} ${H}L0 ${H}Z" fill="var(--deep)"/><path d="M0 ${base}H${W}" stroke="#ffffff55"/>
<path d="${d}" fill="none" stroke="#fff" stroke-width="4"/>
<path d="M${a - dx} ${y(a) - m * dx}L${a + dx} ${y(a) + m * dx}" stroke="var(--sun)" stroke-width="4" stroke-linecap="round"/>
${U.map((u, i) => { const p = pct(u), on = i === si, c = 2 * Math.PI * 21; return `<g data-a="sel:${u.id}" tabindex="0" role="button" aria-label="${u.t}, ${p}%">
<path d="M${x(i)} ${y(x(i))}V${base}" stroke="#ffffff66" stroke-dasharray="3 5"/><rect x="${x(i) - 47}" y="${y(x(i)) - 30}" width="94" height="${base + 40 - y(x(i))}" fill="transparent"/>
<circle cx="${x(i)}" cy="${y(x(i))}" r="21" fill="${on ? 'var(--sun)' : 'var(--field)'}" stroke="#ffffff99" stroke-width="3"/>
<circle cx="${x(i)}" cy="${y(x(i))}" r="21" fill="none" stroke="#58e0a8" stroke-width="6" stroke-dasharray="${c * p / 100} ${c}" transform="rotate(-90 ${x(i)} ${y(x(i))})"/>
<text x="${x(i)}" y="${y(x(i)) + 6}" text-anchor="middle" font-weight="800" font-size="17" fill="${on ? '#2b0713' : '#fff'}">${i + 1}</text>
<text x="${x(i)}" y="${base + 24}" text-anchor="middle" font-size="13.500" font-weight="${on ? 800 : 600}" fill="${on ? 'var(--sun)' : '#fff'}">${u.c}</text></g>`; }).join('')}</svg></div>`;
};

/* ---------- vistas ---------- */
const top = () => `<div class="w top"><span>${logo}</span><span>Mate1</span><span>Racha <b>${streak()}</b></span><span>Puntos <b>${S.xp}</b></span></div>`;
const views = {
  home() {
    const u = $u(V.u), k = weak(), n = S.d[day()] || 0, e = missed().length, rec = next();
    return `<div class="hero">${top()}<div class="w"><h1>Derivadas para Mate 1</h1></div>${map()}
<section class="sel"><div class="w"><div><h2>${u.t}</h2><p>${done(u)} de ${u.P.length} ejercicios dominados${u === rec ? '. Es tu siguiente paso.' : ''}</p></div><div class="row">${btn('go:' + u.id, 'Practicar', 's')}${btn('unit:' + u.id, 'Teoría y ejemplos', 'o')}</div></div></section></div>
<div class="w"><section class="sec day"><div><h2>Hoy</h2><p class="mut" style="margin:6px 0">${n} de 10 respuestas</p><div class="bar"><i style="width:${Math.min(100, n * 10)}%"></i></div></div>
<div><h2>Para reforzar</h2>${k.length ? `<p style="margin:6px 0 12px">${k.slice(0, 2).map(t => T[t].t).join(' y ')}</p><div class="row">${btn('sheet:' + k[0], 'Ver teoría')}${btn('miss', 'Repetir mis ' + e + (e > 1 ? ' errores' : ' error'), 'p')}</div>` : '<p class="mut" style="margin-top:6px">Cuando falles un ejercicio, aquí aparecerá la teoría que te falta.</p>'}</div></section>
<section class="sec"><h2>Las ${U.length} unidades</h2><div class="us">${U.map((u, i) => `<button class="li" data-a="unit:${u.id}"><i class="${pct(u) === 100 ? 'f' : ''}">${i + 1}</i><b>${u.t}</b><span class="mut sm">${done(u)}/${u.P.length}</span><span class="bar"><i style="width:${pct(u)}%"></i></span></button>`).join('')}</div></section></div>`;
  },
  unit() {
    const u = $u(V.u), i = U.indexOf(u);
    return `<div class="w sec"><button class="b" data-a="tab:home">‹ Ruta</button><h1 style="margin:18px 0 10px">${u.t}</h1><div class="row" style="margin-bottom:22px">${btn('go:' + u.id, 'Practicar', 'p')}${btn('flash:' + u.id, 'Flashcards')}</div>
<h2>Teoría</h2>${u.T.map(t => `<div class="th">${theory(t)}</div>${t === 'def' ? lab() : ''}`).join('')}
<h2 style="margin:26px 0 6px">Ejemplos resueltos</h2><p class="mut">Intenta cada paso en papel antes de mostrarlo.</p><div class="ej">${u.E.map((e, j) => ex(e, u.id, j)).join('')}</div>
<div class="row" style="margin-top:24px">${btn('go:' + u.id, 'Practicar esta unidad', 'p')}${U[i + 1] ? btn('unit:' + U[i + 1].id, 'Siguiente unidad') : ''}</div></div>`;
  },
  train() {
    const b = S.best, e = missed().length, md = (a, t, d, s, k = '') => `<button class="mode ${k}" data-a="${a}"><b>${t}</b><span>${d}</span><small>${s}</small></button>`;
    return `<div class="w sec"><h1 style="margin-bottom:18px">Entrenar</h1><div class="modes">
${md('simset', 'Simulacro de práctica', '10 ejercicios, 60 minutos, nota sobre 20.', S.sim.length ? 'Última nota: ' + S.sim.at(-1).n : 'Sin intentos', 'k')}
${md('mix', 'Mezcla', '8 ejercicios de todas las unidades: decides tú qué regla usar.', Object.keys(S.q).length + ' de ' + Object.keys(P).length + ' vistos')}
${md('flash:', 'Flashcards', 'Fórmulas y teoremas con repetición espaciada.', due().length + ' por repasar')}
${md('miss', 'Mis errores', 'Vuelve sobre lo que fallaste hasta dominarlo.', e + ' pendientes')}
${md('bolt', 'Relámpago', 'Reconoce derivadas de tabla en 60 segundos.', 'Récord: ' + (b.bolt || 0))}
${md('hunt', 'Caza el error', 'Una solución tiene un paso malo. Encuéntralo.', 'Récord: ' + (b.hunt || 0) + ' de ' + 8)}
${md('pair', 'Parejas', 'Une cada función con su derivada.', b.pair ? 'Récord: ' + (1000 - b.pair) + ' s' : 'Sin récord')}
${md('lab', 'Laboratorio', 'Mueve el punto y mira la secante volverse tangente.', 'Gráfico interactivo')}</div></div>`;
  },
  lab: () => `<div class="w sec"><button class="b" data-a="tab:train">‹ Entrenar</button><h1 style="margin:18px 0 10px">De la secante a la tangente</h1><p>$P$ es el punto que miras y $Q$ es un segundo punto. Acerca $Q$ a $P$ y verás que la secante se convierte en la tangente. Luego prueba la curva $|x|$ con $a=0$.</p>`.split('$').map((x, i) => i % 2 ? K(x) : x).join('') + lab() + '</div>',
  theory() {
    return `<div class="w sec"><h1 style="margin-bottom:16px">Teoría</h1><input type="search" id="find" placeholder="Buscar: cadena, Leibniz, inversa…" aria-label="Buscar teoría" value="${esc(V.s || '').replace(/"/g, '&quot;')}"><div id="tl" style="margin-top:14px">${tlist()}</div></div>`;
  },
  prog() {
    const q = Object.values(S.q), ok = q.reduce((a, x) => a + x[0], 0), all = ok + q.reduce((a, x) => a + x[1], 0), dom = q.filter(x => x[2]).length, D = [...Array(14)].map((_, i) => S.d[day(i - 13)] || 0), mx = Math.max(...D, 10);
    return `<div class="w sec"><h1 style="margin-bottom:20px">Tu avance</h1><div class="pg"><div><div class="day"><div><div class="big">${dom}/${Object.keys(P).length}</div><p class="mut">ejercicios dominados</p></div><div><div class="big">${all ? Math.round(100 * ok / all) + '%' : 'Sin datos'}</div><p class="mut">de aciertos en ${all} respuestas</p></div></div>
<h2 style="margin:20px 0 12px">Respuestas en 14 días</h2><div class="wk" role="img" aria-label="Respuestas por día: ${D.join(', ')}">${D.map(x => `<i style="height:${100 * x / mx}%;${x ? '' : 'background:var(--line)'}"></i>`).join('')}</div><p class="mut sm" style="display:flex;justify-content:space-between;max-width:none"><span>hace 13 días</span><span>hoy: ${D[13]}</span></p>
</div><div><h2 style="margin:0 0 6px">Simulacros</h2>${S.sim.length ? S.sim.slice(-8).reverse().map(s => `<div class="li"><i>${s.n}</i><b>${s.t}</b><span class="mut sm">${new Date(s.ts).toLocaleDateString('es-PE', { day: 'numeric', month: 'short' })}</span></div>`).join('') : '<p class="mut">Tu primera nota aparecerá aquí.</p>' + btn('simset', 'Hacer un simulacro', 'p')}
<div id="inst"></div><h2 style="margin:28px 0 8px">Empezar de cero</h2><p class="mut">${ref ? 'Tu avance se guarda en tu cuenta y te sigue en otros equipos.' : 'Tu avance se guarda en este navegador.'}</p>${V.rs ? `<div class="row">${btn('reset', 'Sí, borrar todo mi avance', 'p')}${btn('tab:prog', 'Cancelar')}</div>` : btn('askreset', 'Borrar avance')}</div></div></div>`;
  },
  simset: () => `<div class="w n sec"><button class="b" data-a="tab:train">‹ Entrenar</button><h1 style="margin:18px 0 10px">Simulacro de práctica</h1><p>Resuelve en papel, como en la práctica calificada, y luego marca. Verás la nota y las soluciones al entregar.</p>${SC.map((s, i) => `<button class="li" data-a="sim:${i}"><i>${i + 1}</i><span><b>${s[0]}</b><br><span class="mut sm">Unidades ${s[1] + 1} a ${s[2]}</span></span><span class="b p">Empezar</span></button>`).join('')}</div>`
};
const SC = [['Definición, reglas y cadena', 0, 4], ['Exponencial, inversas e implícita', 4, 7], ['Tangentes, orden superior y razones', 7, 10], ['Teoremas y extremos', 10, 12], ['Todo el tema de derivadas', 0, 12]];
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const tlist = () => { const s = norm(V.s || ''); return U.map(u => { const l = u.T.filter(t => !s || norm(u.t + ' ' + T[t].t + ' ' + T[t].b.join(' ')).includes(s)); return l.length ? `<h2 style="margin:22px 0 6px;font-size:20px">${u.t}</h2>` + l.map(t => `<details ${s && l.length < 3 ? 'open' : ''}><summary>${T[t].t}</summary>${theory(t).replace(/^<h3>.*?<\/h3>/, '')}<div style="height:12px"></div></details>`).join('') : ''; }).join('') || '<p class="mut">No hay fichas con esas palabras.</p>'; };
const ex = (e, u, j) => { const n = V.ex?.[j] || 0; return `<div class="th" id="ex${j}"><h3>Ejemplo ${j + 1}</h3><p class="x">${M(e.q)}</p>${steps(e.s, n)}${n > e.s.length ? `<div class="ans x">${M(e.a)}</div>` : `<div class="row">${btn('ex:' + j, n === e.s.length ? 'Ver respuesta' : n ? 'Siguiente paso' : 'Ver primer paso', 'p')}${btn('exall:' + j, 'Ver todo')}</div>`}</div>`; };

/* ---------- laboratorio ---------- */
const FN = [['x²', x => x * x, [-3, 3.4], [-2, 10], 2], ['x³ − 3x', x => x ** 3 - 3 * x, [-3, 3], [-6, 6], 2], ['sen x', Math.sin, [-3.5, 3.5], [-2, 2], 1], ['eˣ', Math.exp, [-3, 3], [-2, 9], 2], ['|x|', Math.abs, [-3, 3], [-1.5, 4], 1], ['x·|x|', x => x * Math.abs(x), [-3, 3], [-6, 6], 2]];
let L = { f: 0, a: 1, h: 1 };
const lab = () => `<div class="lc"><div class="lab"><div class="l1"><h3 style="margin-bottom:6px">Muévelo tú</h3><p>Elige una curva y mueve los dos controles. Mira cómo cambia la cuenta.</p><label for="lf">Curva f(x)<select id="lf">${FN.map((f, i) => `<option value="${i}" ${i === L.f ? 'selected' : ''}>${f[0]}</option>`).join('')}</select></label></div><div id="lsvg"></div><div class="l2"><label for="la"><span><b class="k1">a</b>: dónde miras</span><input type="range" id="la" min="-2" max="2" step="0.1" value="${L.a}"></label><label for="lh"><span><b class="k2">h</b>: cuánto avanzas</span><input type="range" id="lh" min="-2" max="2" step="0.05" value="${L.h}"></label><div class="row" style="margin-top:8px">${btn('acerca', 'Acercar Q a P', 'p')}</div><div id="lout" aria-live="off"></div></div></div></div>`;
const drawLab = () => {
  const s = document.getElementById('lsvg'); if (!s) return;
  const [name, f, xr, yr, py] = FN[L.f], n = numero, z = v => Math.abs(v) < 1e-9 ? 0 : v, a = z(L.a), h = z(L.h), e = 1e-5;
  const l = (f(a) - f(a - e)) / e, r = (f(a + e) - f(a)) / e, der = Math.abs(l - r) < .01 ? z(Math.round((l + r) * 5e3) / 1e4) : null, b = a + h, A0 = f(a), B = f(b), sec = h ? (B - A0) / h : null, far = Math.abs(h) >= .5;
  const R = [], P2 = [[a, A0, 'P', b >= a ? -10 : 10, -10]], S2 = [], D = [[a, A0, 'a = ' + n(a)]];
  if (der !== null) R.push([der, a, A0, 'var(--link)']);
  if (h) { R.push([sec, a, A0, 'var(--bad)', '', 0, 0, 1]); S2.push([a, A0, b, A0, 'var(--ok)'], [b, A0, b, B, 'var(--az)']); P2.push([b, B, 'Q', b >= a ? 10 : -10, -10, 'var(--bad)']); D.push([b, A0, far ? 'a+h' : '']); }
  s.innerHTML = graf({ x: xr, y: yr, py, f: [[f]], r: R, s: S2, b: D, p: P2, d: `Curva ${name} con P en a = ${n(a)}` });
  const ap = v => Math.abs(v * 100 - Math.round(v * 100)) > 1e-6 ? '≈ ' : '= ';
  const q = v => v < 0 ? '(' + n(v) + ')' : n(v);
  document.getElementById('lout').innerHTML = `<ul class="cal"><li><b class="k1">P</b> está en a = ${n(a)}. Su altura es f(${n(a)}) ${ap(A0)}<b>${n(A0)}</b></li>` + (h ? `<li><b class="k4">Q</b> está en a + h = ${n(a)} + ${q(h)} = ${n(b)}. Su altura es f(${n(b)}) ${ap(B)}<b>${n(B)}</b></li><li><b class="k3">Cambio de altura</b>: ${n(B)} − ${q(A0)} ${ap(B - A0)}<b>${n(B - A0)}</b></li><li><b class="k4">Pendiente de la secante</b> (línea punteada): cambio de altura ÷ h ${ap(sec)}<b>${n(sec)}</b></li>` : '<li><b class="k4">Q</b> llegó a P. Ya no hay secante: la cuenta daría 0 ÷ 0, por eso se usa el límite.</li>') + `<li>${der !== null ? `<b class="k1">Pendiente de la tangente</b> (línea continua), es decir f′(${n(a)}) ${ap(der)}<b>${n(der)}</b>` : `<b class="k1">No hay tangente en este punto</b>: por la izquierda la pendiente es ${n(l)} y por la derecha ${n(r)}.`}</li></ul>`;
};

/* ---------- sesiones ---------- */
const order = id => shuf(P[id].o.map((_, i) => i));
const start = g => { G = { i: 0, ok: 0, n: 0, st: 0, ...g }; if (G.q && !G.o) { G.o = {}; G.q.forEach(i => G.o[i] ||= order(i)); } paint(1); };
const practice = u => {
  const l = [...u.P].sort((a, b) => { const r = i => S.q[i] ? (S.q[i][2] ? 9 : 0) : 1; return r(a) - r(b) || P[a].n - P[b].n; }).slice(0, 5).sort((a, b) => P[a].n - P[b].n);
  start({ k: 'prac', t: u.t, u: u.id, q: l });
};
const close = `<button class="ic" data-a="quit" aria-label="Salir">×</button>`;
const shell = (p, body, foot, extra = '', g = '') => `<div class="q w ${g || 'n'}"><div class="qt">${close}<div class="bar"><i style="width:${p}%"></i></div>${extra}</div><div class="qb">${body}</div><div class="qf">${foot}</div></div>`;
const opts = (id, sel, rev) => G.o[id].map((j, k) => { const c = rev ? (j === 0 ? 'g' : j === sel ? 'r' : '') : j === sel ? 'on' : ''; return `<button class="op ${c}" data-a="pick:${j}" ${rev ? 'disabled' : ''} aria-pressed="${j === sel}"><i>${'ABCD'[k]}</i><span class="x">${M(P[id].o[j][0])}</span></button>`; }).join('');
const need = p => `<div class="need"><h2>Teoría que necesitas</h2><div class="th">${theory(p.t[0])}</div>${p.t.slice(1).map(t => `<details><summary>${T[t].t}</summary>${theory(t).replace(/^<h3>.*?<\/h3>/, '')}</details>`).join('')}<div class="row" style="margin-top:12px">${btn('exsheet:' + p.u.id, 'Ver un ejemplo resuelto')}</div></div>`;
const solve = (p, n) => n ? `<h2 style="margin:20px 0 6px">Solución paso a paso</h2>${steps(p.s, n)}${n < p.s.length ? `<div class="row">${btn('step', 'Siguiente paso', 'p')}${btn('stepall', 'Ver todo')}</div>` : `<div class="ans x">Respuesta: ${M(p.o[0][0])}</div>`}` : '';
const LV = ['', 'Básico', 'Intermedio', 'Nivel práctica'];
const clock = s => (s / 60 | 0) + ':' + String(s % 60).padStart(2, '0');
const end = (t, sub, extra = '', b = '') => `<div class="q w n"><div class="qt">${close}</div><div class="qb" style="padding-top:24px"><h1>${t}</h1><p style="margin:12px 0 22px;font-size:18px">${sub}</p>${extra}</div><div class="qf"><div class="row">${b}${btn('quit', 'Terminar', 'p')}</div></div></div>`;
const ses = {
  prac() {
    if (G.i >= G.q.length) {
      const w = [...new Set(G.bad || [])].map(i => P[i].t[0]).filter((x, i, a) => a.indexOf(x) === i);
      return end(G.bad?.length ? 'Sesión terminada' : 'Sesión perfecta', `Acertaste ${G.ok} de ${G.n} al primer intento.`, w.length ? `<h2>Repasa esto</h2>${w.map(t => `<button class="li" data-a="sheet:${t}"><i>›</i><b>${T[t].t}</b><span class="mut sm">Ver</span></button>`).join('')}` : '<p>Sube la exigencia: prueba un simulacro o la siguiente unidad.</p>', G.u ? btn('go:' + G.u, 'Otra ronda') : '');
    }
    const id = G.q[G.i], p = P[id], ok = G.a === 0;
    const body = `<div class="qg"><div><span class="mut sm">${p.u.t}. ${LV[p.n]}${G.re?.includes(G.i) ? '. Segundo intento' : ''}</span><div class="ask x">${M(p.q)}</div></div><div class="qo">${opts(id, G.a, G.rev)}${G.hint && !G.rev ? `<div class="fx" style="padding:14px"><b>Pista.</b> Usa: ${p.t.map(t => T[t].t.toLowerCase()).join('; ')}.<div class="x">Primer paso: ${M(p.s[0])}</div></div>` : ''}${G.rev ? `<div class="fb ${ok ? 'g' : 'r'}" id="fb" tabindex="-1"><h2>${ok ? 'Correcto' : 'Todavía no'}</h2>${ok ? '' : `<div class="x">${G.a > 0 ? M(p.o[G.a][1]) : 'Está bien no saberlo aún. Mira la teoría y la solución.'}</div>`}${G.st ? '' : `<div style="margin-top:12px">${btn('step', 'Ver solución paso a paso', ok ? '' : 'p')}</div>`}</div>` : ''}</div><div class="qs">${G.rev ? solve(p, G.st) : ''}</div></div>${G.rev && !ok ? need(p) : ''}`;
    return shell(100 * G.i / G.q.length, body, `<div class="row">${G.rev ? btn('next', 'Continuar', 'p') : `${btn('hint', 'Pista')}${G.a === undefined ? btn('dunno', 'No lo sé') : ''}${btn('check', 'Comprobar', 'p', G.a === undefined ? 'disabled' : '')}`}</div>`, '', 'g');
  },
  sim() {
    if (G.fin) return end('Nota: ' + G.nota, `${G.nota / 2} de 10 correctas. ${G.nota >= 17 ? 'Estás para la práctica.' : G.nota >= 11 ? 'Buen avance: corrige los fallos y repite.' : 'Revisa las soluciones y la teoría antes de repetir.'}`, G.q.map((id, i) => { const p = P[id], a = G.r[id], ok = a === 0; return `<details><summary style="color:var(${ok ? '--ok' : '--bad'})">${i + 1}. ${p.u.t}: ${ok ? 'correcta' : a === undefined ? 'sin responder' : 'incorrecta'}</summary><p class="x">${M(p.q)}</p>${a > 0 ? `<p class="x">Marcaste ${M(p.o[a][0])}. ${M(p.o[a][1])}</p>` : ''}${steps(p.s, 9)}<div class="ans x">Respuesta: ${M(p.o[0][0])}</div>${ok ? '' : `<div class="row" style="margin-bottom:14px">${btn('sheet:' + p.t[0], 'Teoría: ' + T[p.t[0]].t)}</div>`}</details>`; }).join(''));
    const id = G.q[G.i], n = Object.keys(G.r).length;
    return shell(10 * n, `<div class="dots">${G.q.map((q, i) => `<button data-a="jump:${i}" class="${G.r[q] !== undefined ? 'd' : ''} ${i === G.i ? 'on' : ''}" aria-label="Pregunta ${i + 1}">${i + 1}</button>`).join('')}</div><div class="qg"><div class="ask x" style="margin-top:20px">${M(P[id].q)}</div><div class="qo" style="margin-top:20px">${opts(id, G.r[id])}</div></div>`, G.sure ? `<p>Te faltan ${10 - n}. ¿Entregar así?</p><div class="row">${btn('nosure', 'Seguir')}${btn('deliver', 'Entregar', 'p')}</div>` : `<div class="row">${G.i < 9 ? btn('jump:' + (G.i + 1), 'Siguiente') : ''}${btn('deliver', 'Entregar práctica', 'p')}</div>`, `<b id="clk">${clock(left())}</b>`, 'g');
  },
  flash() {
    if (G.i >= G.q.length) return end('Mazo al día', G.q.length ? `Repasaste ${G.q.length} ${G.q.length > 1 ? 'tarjetas' : 'tarjeta'}. Las que no sabías vuelven hoy; las demás, en unos días.` : 'No hay tarjetas pendientes por ahora.', '', G.q.length ? '' : btn('flashall:' + (G.u || ''), 'Repasar igual'));
    const c = F[G.q[G.i]];
    return shell(100 * G.i / G.q.length, `<p class="mut sm">${c.u.t}</p><button class="card ${G.v ? 'v' : ''}" data-a="flip"><span class="x">${M(G.v ? c.b : c.a)}</span><small>${G.v ? 'Respuesta' : 'Dilo en voz alta y toca para comprobar'}</small></button>`, `<div class="row">${G.v ? btn('fc:0', 'No la sabía') + btn('fc:1', 'La sabía', 'p') : btn('flip', 'Mostrar respuesta', 'p')}</div>`);
  },
  bolt() {
    if (left() <= 0) return end(G.ok + ' aciertos', G.ok && G.ok >= (S.best.bolt || 0) ? 'Es tu mejor marca.' : 'Tu récord es ' + (S.best.bolt || 0) + '.', G.w?.length ? '<h2>Para memorizar</h2>' + G.w.map(i => `<div class="fx x">${K('\\left(' + RP[i][0] + '\\right)\'=' + RP[i][1], 1)}</div>`).join('') : '', btn('bolt', 'Otra vez'));
    return shell(100 * left() / 60, `<p class="mut">Deriva respecto de x</p><div class="card" style="min-height:130px;margin-bottom:16px">${K(RP[G.c][0], 1)}</div><div class="par">${G.l.map(j => `<button class="op ${G.x === j ? 'r' : ''}" data-a="bp:${j}">${K(RP[j][1])}</button>`).join('')}</div>`, `<b>${G.ok} aciertos</b>`, `<b id="clk">${clock(left())}</b>`);
  },
  pair() {
    const fin = G.m.length === 10;
    if (fin) return end('Completado en ' + G.s + ' s', 1000 - (S.best.pair || 0) === G.s ? 'Es tu mejor tiempo.' : 'Tu récord es ' + (1000 - S.best.pair) + ' s.', '', btn('pair', 'Otra vez'));
    return shell(10 * G.m.length, `<h2 style="margin-bottom:14px">Une cada función con su derivada</h2><div class="par">${[0, 1, 2, 3, 4].flatMap(r => [[0, G.l[r]], [1, G.r[r]]]).map(([s, j]) => { const k = s + '-' + j; return `<button class="op ${G.m.includes(k) ? 'g' : G.x?.includes(k) ? 'r' : G.p === k ? 'on' : ''}" data-a="pp:${k}" ${G.m.includes(k) ? 'disabled' : ''}>${K(RP[j][s])}</button>`; }).join('')}</div>`, '<span class="mut">Izquierda: función. Derecha: derivada.</span>');
  },
  hunt() {
    if (G.i >= G.q.length) return end(G.ok + ' de ' + G.q.length, 'Detectar errores ajenos te entrena para revisar los tuyos antes de entregar.', '', btn('hunt', 'Otra vez'));
    const c = C[G.q[G.i]], v = G.a !== undefined;
    return shell(100 * G.i / G.q.length, `<div class="qg"><div><p class="mut">¿Qué paso está mal?</p><div class="ask x">${M(c.q)}</div></div><div class="qo">${c.s.map((s, i) => `<button class="op ${v ? (i === c.x ? 'g' : i === G.a ? 'r' : '') : ''}" data-a="hp:${i}" ${v ? 'disabled' : ''}><i>${i + 1}</i><span class="x">${M(s)}</span></button>`).join('')}${v ? `<div class="fb ${G.a === c.x ? 'g' : 'r'}" id="fb" tabindex="-1"><h2>${G.a === c.x ? 'Bien visto' : 'El error está en el paso ' + (c.x + 1)}</h2><div class="x">${M(c.w)}</div><div style="margin-top:12px">${btn('sheet:' + c.t, 'Ver teoría')}</div></div>` : ''}</div></div>`, `<div class="row">${v ? btn('hn', 'Continuar', 'p') : '<span class="mut">Toca el paso equivocado.</span>'}</div>`, '', 'g');
  }
};
const left = () => Math.max(0, Math.round((G.end - Date.now()) / 1000));
const draw4 = () => { G.c = shuf([...RP.keys()].filter(i => i !== G.c))[0]; G.l = shuf([G.c, ...shuf([...RP.keys()].filter(i => i !== G.c)).slice(0, 3)]); G.x = null; };
const finish = () => { if (G.fin) return; let ok = 0; for (const id of G.q) { const r = G.r[id] === 0; ok += r; if (G.r[id] !== undefined) mark(id, r); } G.nota = ok * 2; G.fin = 1; S.sim.push({ ts: Date.now(), n: G.nota, t: G.t }); save(); };
setInterval(() => {
  if (!G?.end || G.fin || (G.k === 'bolt' && G.saved)) return;
  const c = document.getElementById('clk'); if (c) c.textContent = clock(left());
  if (G.k === 'bolt') { const b = document.querySelector('.qt .bar i'); if (b) b.style.width = 100 * left() / 60 + '%'; }
  if (left() <= 0) { if (G.k === 'sim') finish(); else { G.saved = 1; S.best.bolt = Math.max(S.best.bolt || 0, G.ok); if (G.ok) tick(); } paint(1); }
}, 500);

/* ---------- hoja de teoría ---------- */
const dlg = document.createElement('dialog'); document.body.append(dlg);
dlg.style.cssText = 'border:0;border-radius:20px;background:var(--bg);color:var(--ink);width:min(980px,calc(100% - 24px));max-height:calc(86dvh / var(--z,1));padding:20px;overflow:auto';
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
const sheet = h => { dlg.innerHTML = `<div style="text-align:end"><button class="ic" data-a="shut" aria-label="Cerrar">×</button></div>${h}`; dlg.showModal(); dlg.scrollTop = 0; };

/* ---------- acciones ---------- */
const leave = () => { G = null; paint(1); };
const A = {
  tab: v => { V = { v, u: V.u }; G = null; paint(1); }, sel: u => { V.u = u; paint(); }, unit: u => { V = { v: 'unit', u }; G = null; paint(1); },
  go: u => practice($u(u)), mix: () => { const l = shuf(U).slice(0, 8).map(u => shuf(u.P).sort((a, b) => (S.q[a]?.[2] || 0) - (S.q[b]?.[2] || 0))[0]); start({ k: 'prac', t: 'Mezcla', q: l }); },
  miss: () => { const m = missed(); if (m.length) start({ k: 'prac', t: 'Mis errores', q: shuf(m).slice(0, 8) }); else sheet('<h2>Sin errores pendientes</h2><p style="margin-top:8px">Cuando falles un ejercicio quedará guardado aquí hasta que lo resuelvas bien.</p>'); },
  ex: j => { V.ex = { ...V.ex, [j]: (V.ex?.[j] || 0) + 1 }; paint(); }, exall: j => { V.ex = { ...V.ex, [j]: 99 }; paint(); },
  les: v => { const [id, n] = v.split(':'); LN[id] = +n; document.querySelectorAll(`[data-l="${id}"]`).forEach(e => { e.outerHTML = lesson(id); }); const e = (dlg.open ? dlg : document).querySelector(`[data-l="${id}"]`); if (e && e.getBoundingClientRect().top < 0) e.scrollIntoView({ block: 'start' }); },
  acerca: () => { clearInterval(L.t); L.t = setInterval(() => { L.h = Math.abs(L.h) < .06 ? 0 : Math.round(L.h * .8 * 100) / 100; const e = document.getElementById('lh'); if (e) e.value = L.h; drawLab(); if (!L.h || !e) clearInterval(L.t); }, 260); },
  lab: () => A.tab('lab'), simset: () => A.tab('simset'),
  sim: i => { const s = SC[i], us = U.slice(s[1], s[2]); let l = [], r = 0; const pool = us.map(u => shuf(u.P).sort((a, b) => (P[b].n > 1) - (P[a].n > 1))); while (l.length < 10) { for (const p of shuf(pool)) if (p[r] && l.length < 10) l.push(p[r]); r++; } start({ k: 'sim', t: s[0], q: l.sort((a, b) => P[a].n - P[b].n), r: {}, end: Date.now() + 36e5 }); },
  jump: i => { G.i = +i; G.sure = 0; paint(1); }, nosure: () => { G.sure = 0; paint(); }, deliver: () => { if (Object.keys(G.r).length < 10 && !G.sure) { G.sure = 1; return paint(); } finish(); paint(1); },
  pick: j => { if (G.k === 'sim') G.r[G.q[G.i]] = +j; else G.a = +j; paint(); },
  hint: () => { G.hint = 1; paint(); }, dunno: () => { G.a = -1; A.check(); },
  check: () => { const id = G.q[G.i], ok = G.a === 0, re = G.re?.includes(G.i); G.rev = 1; G.st = 0; mark(id, ok); if (!re) { G.n++; if (ok) G.ok++; else { (G.bad ||= []).push(id); (G.re ||= []).push(G.q.length); G.q.push(id); G.o[id] = G.o[id]; } } paint(); document.getElementById('fb')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); },
  step: () => { G.st++; paint(); }, stepall: () => { G.st = 99; paint(); },
  next: () => { G.i++; G.a = undefined; G.rev = G.hint = G.st = 0; if (G.q[G.i]) G.o[G.q[G.i]] = order(G.q[G.i]); paint(1); },
  flash: u => start({ k: 'flash', u, q: shuf(due(u)).slice(0, 15), o: {} }), flashall: u => start({ k: 'flash', u, q: shuf(Object.keys(F).filter(i => !u || F[i].u.id === u)).slice(0, 15), o: {} }),
  flip: () => { G.v = !G.v; paint(); }, fc: k => { const id = G.q[G.i], b = +k ? Math.min((S.f[id]?.[0] || 0) + 1, 6) : 0; S.f[id] = [b, day(b ? 2 ** (b - 1) : 0)]; if (+k) S.xp += 2; tick(); G.i++; G.v = false; paint(1); },
  bolt: () => { G = { k: 'bolt', ok: 0, end: Date.now() + 6e4, w: [] }; draw4(); paint(1); },
  bp: j => { if (left() <= 0) return; if (+j === G.c) { G.ok++; S.xp += 3; draw4(); } else { G.x = +j; if (!G.w.includes(G.c)) G.w.push(G.c); G.end -= 3000; } paint(); },
  pair: () => { const l = shuf([...RP.keys()]).slice(0, 5); G = { k: 'pair', l: shuf(l), r: shuf(l), m: [], t0: Date.now() }; paint(1); },
  pp: k => { G.x = null; const [s, j] = k.split('-'); if (!G.p || G.p[0] === s) G.p = k; else { if (G.p.split('-')[1] === j) G.m.push(k, G.p); else G.x = [k, G.p]; G.p = null; } if (G.m.length === 10) { G.s = Math.min(999, Math.round((Date.now() - G.t0) / 1000)); S.best.pair = Math.max(S.best.pair || 0, 1000 - G.s); S.xp += 10; tick(); } paint(); },
  hunt: () => { G = { k: 'hunt', i: 0, ok: 0, q: shuf([...C.keys()]).slice(0, 8) }; paint(1); },
  hp: i => { G.a = +i; if (G.a === C[G.q[G.i]].x) { G.ok++; S.xp += 10; } tick(); paint(); document.getElementById('fb')?.scrollIntoView({ block: 'nearest' }); }, hn: () => { G.i++; G.a = undefined; if (G.i >= G.q.length) { S.best.hunt = Math.max(S.best.hunt || 0, G.ok); save(); } paint(1); },
  sheet: t => sheet(theory(t, 'h2')), exsheet: u => { const e = $u(u).E; sheet(e.map((x, i) => `<div class="th"><h2>Ejemplo ${i + 1}</h2><p class="x" style="margin-top:8px">${M(x.q)}</p>${steps(x.s, 99)}<div class="ans x">${M(x.a)}</div></div>`).join('')); },
  shut: () => dlg.close(), quit: leave, askreset: () => { V.rs = 1; paint(); }, reset: () => { S = { ...blank(), z: Date.now() }; save(); V = { v: 'home', u: U[0].id }; paint(1); }
};
const IC = { home: ['Ruta', 'M3 20C13 20 10 5 21 5M6 21 17 3'], train: ['Entrenar', 'M13 2 4 14h7l-1 8 9-12h-7z'], theory: ['Teoría', 'M12 6C9 4 5 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-2-1-6-1-9 1zM12 6v14'], prog: ['Avance', 'M4 20v-6M10 20V9M16 20v-9M21 20V4'] };
let seen;
const paint = topv => {
  const mx = document.getElementById('map')?.scrollLeft;
  document.body.className = G ? 'ses' : '';
  app.innerHTML = G ? ses[G.k]() : views[V.v]();
  ls(KEY + '-ses', G && !G.fin ? G : null);
  nav.innerHTML = Object.entries(IC).map(([k, [t, d]]) => `<button data-a="tab:${k}" class="${V.v === k || (k === 'home' && V.v === 'unit') || (k === 'train' && /lab|simset/.test(V.v)) ? 'on' : ''}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>${t}</button>`).join('');
  const m = document.getElementById('map');
  if (m) { if (mx !== undefined) m.scrollLeft = mx; const i = U.findIndex(u => u.id === V.u), x = (62 + i * 1056 / (U.length - 1)) / 1180 * m.scrollWidth - m.clientWidth / 2; seen ? m.scrollTo({ left: x, behavior: 'smooth' }) : m.scrollLeft = x; seen = 1; }
  if (topv) scrollTo(0, 0);
  drawLab();
  window.pintaInstalar?.();
};
const act = s => { const i = s.indexOf(':'); i < 0 ? A[s]() : A[s.slice(0, i)](s.slice(i + 1)); };
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) act(b.dataset.a); });
document.addEventListener('keydown', e => {
  if (e.target.matches('input,select') || dlg.open) return;
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('g[data-a]')) { e.preventDefault(); return act(e.target.dataset.a); }
  if (!G) return;
  const n = 'abcd'.indexOf(e.key.toLowerCase()), k = n >= 0 && e.key.length === 1 ? n : '1234'.indexOf(e.key);
  if (k >= 0 && e.key.length === 1) document.querySelectorAll('.qb .op')[k]?.click();
  else if (e.key === 'Enter' && !e.target.matches('button')) document.querySelector('.qf .b.p:not([disabled])')?.click();
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'find') { V.s = t.value; document.getElementById('tl').innerHTML = tlist(); }
  if (t.id === 'lf') L.f = +t.value; if (t.id === 'la') L.a = +t.value; if (t.id === 'lh') L.h = +t.value;
  if (/^l[fah]$/.test(t.id)) { clearInterval(L.t); drawLab(); }
});
if (G && (!ses[G.k] || (G.k !== 'pair' && G.k !== 'bolt' && !G.q) || G.k === 'bolt')) G = null;
paint();

/* ---------- avance en la cuenta ---------- */
(async () => {
  try {
    if (!window.claude?.use) return;
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
    if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    const r = db.doc('data/users/' + id + '/avance'), s = await r.get();
    if (s.metadata?.fromCache) return;
    if (s.exists) S = merge(S, s.data());
    S = JSON.parse(JSON.stringify(S)); ref = r; save();
    if (!G && V.v === 'home') { V.u = next().id; paint(); }
  } catch { /* sin cuenta: queda en este navegador */ }
})();
}
