{
/* ---------- contenido ---------- */
const U = [], T = {}, P = {}, F = {}, RP = [], C = [];
{
  let u, o;
  for (const l of window.RAW.split('\n')) {
    if (!l) continue;
    const k = l[0] === '@' ? l.slice(0, 2) : l[0], f = l.slice(3).split(' :: ');
    if (k === '@U' && U.some(x => x.id === f[0])) u = U.find(x => x.id === f[0]);
    else if (k === '@U') U.push(u = { id: f[0], t: f[1], c: f[2], T: [], E: [], P: [], F: [] });
    else if (k === '@T') { o = T[f[0]] = { id: f[0], t: f[1], u, b: [], k: 'T' }; u.T.push(f[0]); }
    else if (k === '@E') { o = { q: f[0], s: [], k: 'E' }; u.E.push(o); }
    else if (k === '@P') { o = P[f[0]] = { id: f[0], n: +f[1], t: f[2].split(','), u, o: [], s: [], k: 'P' }; u.P.push(f[0]); }
    else if (k === '@F') { const id = u.id + '-' + u.F.length; u.F.push(id); F[id] = { a: f[0], b: f[1], c: f[2], g: f[3], u }; }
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

for (const b of window.LEC.split('\n@G ').slice(1)) {
  const [id, ...l] = b.split('\n'), f = c => l.filter(x => x[0] === c).map(x => x.slice(2).split(' :: '));
  let rg = ''; T[id].g = l.filter(x => x[0] === '+' || x[0] === '*').flatMap(x => { if (x[0] === '*') { rg = x.slice(2); return []; } const p = x.slice(2).split(' :: '); return [[p[0], p[1], p[2], rg]]; }); T[id].m = f('!');
}
const EJ = {}, PI = {};
{
  let l;
  for (const x of window.EJ.split('\n')) {
    const f = x.slice(2).split(' :: ');
    if (x.startsWith('@X')) { const [u, k] = x.slice(3).split(' '); l = EJ[u + k] = []; }
    else if (x[0] === '?') l.push({ q: f[0], o: f[1], s: [] });
    else if (x[0] === '-') l.at(-1).s.push(f);
    else if (x[0] === '>') l.at(-1).a = f[0];
  }
  for (const x of window.PI.split('\n')) if (x) { const [id, o, w] = x.split(' :: '); PI[id] = [o, w]; }
}

/* resumen de lo que hay que saber en cada tema */
const RE = {};
for (const b of window.RE.split('\n@B ').slice(1)) { const [id, ...l] = b.split('\n'); RE[id] = []; for (const x of l) { const f = x.slice(2).split(' :: '); if (x[0] === '+') RE[id].push(f); else if (x[0] === '-') RE[id].at(-1).ej = f; } }

/* ---------- fórmulas ---------- */
const memo = {};
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const K = (s, d) => memo[(d ? 1 : 0) + s] ??= window.katex
  ? katex.renderToString(s, { displayMode: !!d, throwOnError: false, strict: false, macros: { '\\arcsen': '\\operatorname{arcsen}' } })
  : '<code>' + esc(s) + '</code>';
const M = s => s.split('$').map((x, i) => i % 2 ? K(x) : esc(x)).join('').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
/* recuerda qué es la comilla cuando aparece en la pantalla */
const prima = (...s) => { const m = s.filter(Boolean).join(' '); return /'/.test(m.split('$').filter((_, i) => i % 2).join(' ')) || /&#39;|f'|\)'|y'|u'/.test(m) ? `<p class="leg">${K("'")} se lee "prima": significa derivada (pendiente).${/''/.test(m) ? ` ${K("''")}: derivada dos veces.` : ''}</p>` : ''; };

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
const save = () => { ls(KEY, S); clearTimeout(tm); tm = setTimeout(push, 1500); window.claseCambio?.(); };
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
const logo = `<svg viewBox="0 0 32 32" fill="none" stroke-linecap="round" stroke-width="3" aria-hidden="true"><path d="M3 27C14 27 11 7 29 6" stroke="#fff"/><path d="M5 28 22 3" stroke="#ffd02e"/><circle cx="13" cy="16.300" r="3" fill="#ffd02e"/></svg>`;
const steps = (s, n) => `<ol class="steps">${s.slice(0, n).map((x, i) => `<li><i>${i + 1}</i><div class="x">${M(x)}</div></li>`).join('')}</ol>`;
const row = (t, n, c = '') => `<div class="rw ${c}"><div class="x">${K('\\displaystyle ' + t)}</div>${n ? `<small>${M(n)}</small>` : ''}</div>`;
/* fila "tex ~ nota ~ ej tex": el ejemplo va debajo de la fórmula, con su rótulo */
const board = s => {
  const l = s.split(' ;; ').map(x => { const [t, ...n] = x.split(' ~ '), e = n.find(y => y.startsWith('ej ')); return [t, n.find(y => y !== e), e?.slice(3)]; });
  if (!l.some(x => x[2])) return `<div class="brd">${l.map(x => row(x[0], x[1])).join('')}</div>`;
  return `<div class="brd cej">${l.map(([t, n, e]) => `<div class="rw"><div class="fo"><div class="x">${K('\\displaystyle ' + t)}</div>${n ? `<small>${M(n)}</small>` : ''}</div>${e ? `<div class="ej"><b>Ejemplo:</b><div class="x">${K('\\displaystyle ' + e)}</div></div>` : ''}</div>`).join('')}</div>`;
};
const vis = f => !f ? '' : f[0] === '=' ? board(f.slice(2)) : fig(f);

/* estado de cada tema */
const ES = ['No empezado', 'En proceso', 'Casi lo domino', 'Dominado'];
const touched = u => u.P.some(i => S.q[i]) || Object.keys(S.r).some(k => k.startsWith('p:' + u.id + ':'));
const est = u => { const d = done(u) / u.P.length; return d >= .8 ? 3 : d >= .5 ? 2 : touched(u) ? 1 : 0; };
const eico = e => `<circle cx="10" cy="10" r="8" fill="${e === 3 ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.500"/>` + ['', '<path d="M10 4a6 6 0 0 1 0 12z" fill="currentColor"/>', '<path d="M10 4a6 6 0 1 1-6 6h6z" fill="currentColor"/>', '<path d="m6 10.500 3 3 5.500-6" fill="none" stroke="var(--ei,#fff)" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/>'][e];
const chip = e => `<span class="est e${e}"><svg viewBox="0 0 20 20" aria-hidden="true">${eico(e)}</svg>${ES[e]}</span>`;

const fy = t => 118 - 46 * Math.sin(t * 9.2 + .4) - 34 * t + 16 * Math.sin(t * 21);
const map = () => {
  const W = 1180, H = 284, x = i => 62 + i * (W - 124) / (U.length - 1), y = p => fy(p / W), si = U.findIndex(u => u.id === V.u);
  let d = ''; for (let p = 0; p <= W; p += 6) d += (p ? 'L' : 'M') + p + ' ' + y(p).toFixed(1);
  const a = x(si), m = (y(a + 1) - y(a - 1)) / 2, dx = 120 / Math.hypot(1, m), base = 214, C = ['#ffffffb0', '#ffd02e', '#ffd02e', '#6ff0b8'];
  return `<div class="map" id="map"><svg viewBox="0 0 ${W} ${H}" role="group" aria-label="Ruta de unidades">
<path d="${d}L${W} ${H}L0 ${H}Z" fill="var(--deep)"/><path d="M0 ${base}H${W}" stroke="#ffffff55"/>
<path d="${d}" fill="none" stroke="#fff" stroke-width="4"/>
<path d="M${a - dx} ${y(a) - m * dx}L${a + dx} ${y(a) + m * dx}" stroke="var(--sun)" stroke-width="4" stroke-linecap="round"/>
${U.map((u, i) => { const e = est(u), on = i === si, X = x(i), Y = y(X); return `<g data-a="unit:${u.id}" tabindex="0" role="button" aria-label="${u.t}. ${ES[e]}">
<path d="M${X} ${Y}V${base}" stroke="#ffffff66" stroke-dasharray="3 5"/><rect x="${X - 47}" y="${Y - 32}" width="94" height="${H - Y + 32}" fill="transparent"/>
<circle cx="${X}" cy="${Y}" r="21" fill="${on ? 'var(--sun)' : 'var(--field)'}" stroke="${e === 3 ? '#6ff0b8' : '#ffffff99'}" stroke-width="${e === 3 ? 5 : 3}"/>
<text x="${X}" y="${Y + 6}" text-anchor="middle" font-weight="800" font-size="17" fill="${on ? '#2b0713' : '#fff'}">${i + 1}</text>
<g transform="translate(${X + 9} ${Y - 31})" color="${C[e]}" style="--ei:#0a3a28"><circle cx="10" cy="10" r="11" fill="var(--deep)"/>${eico(e)}</g>
<text x="${X}" y="${base + 24}" text-anchor="middle" font-size="13.500" font-weight="800" fill="#fff">${u.c}</text>
<text x="${X}" y="${base + 43}" text-anchor="middle" font-size="13" font-weight="600" fill="${C[e]}">${e === 2 ? 'Casi' : ES[e]}</text></g>`; }).join('')}</svg></div>`;
};

/* ---------- pantallas de una sola idea ---------- */
const KD = { T: 'Teoría con ejemplos', R: 'Ejercicios resueltos', M: 'Para memorizar', B: 'Resumen: lo que debes saber' };
const LVN = ['Desde cero', 'Básico', 'Intermedio', 'Avanzado', 'Nivel práctica'];
const memo1 = (g, t, m) => ({ voz: t.id + '.' + (t.m.indexOf(m) + 1), g, tp: t.id, c: 'mem', tag: 'Apréndelo de memoria', h: t.t, mem: m[0], t: m[1] });
/* pantallas de un desarrollo: enunciado, pasos y respuesta */
const desa = (key, e, i, g, tag, x = {}) => {
  const c = { g, q: e.q, ...x }, gx = GX[key + (i + 1)], fk = FP[key].split('|')[i].split(' '), t0 = tag.split('.')[0];
  return [
    { ...c, tag, h: 'Qué buscamos y cómo', t: e.o, gr: gx?.p },
    ...e.s.map((s, j) => ({ ...c, tag: `${t0}. Paso ${j + 1} de ${e.s.length}`, h: s[0], t: s[2], fo: FO[fk[j]], pz: e.s.slice(0, j + 1).map(x => x[1]), gp: gx?.gs?.[j] })),
    { ...c, tag: `${t0}. Respuesta`, h: 'Respuesta y qué significa', ans: e.a, sig: gx?.c, gr: gx?.g && { g: gx.g }, pz: gx?.g ? null : e.s.map(x => x[1]) }];
};
/* ejemplos de una idea de la teoría */
const ejs = (id, g) => { const u = T[id].u.id, l = ET[u].split(' ').flatMap((t, i) => t === id ? [i] : []); return l.flatMap((i, k) => desa(u + 'E', EJ[u + 'E'][i], i, g, l.length > 1 ? `Ejemplo ${k + 1} de ${l.length}` : 'Ejemplo', { tp: id, ej: 1 })); };
const topic = (id, n = '') => {
  const t = T[id], g = n + t.t, l = t.g.map(([h, x, f, rg], i) => ({ g, rg, tp: id, tag: `Paso ${i + 1} de ${t.g.length}`, h, t: x, v: f }));
  if (id === 'def') l.push({ g, tp: id, lab: 1, tag: 'Muévelo tú', h: 'Acerca Q a P' });
  l.push(...ejs(id, g));
  l.push(...t.m.map(m => memo1(g, t, m)));
  const w = t.b.filter(x => x[0] === '!');
  if (w.length) l.push({ g, tp: id, c: 'cui', tag: 'Cuidado', h: 'El error más común', ps: w.map(x => x.slice(2)) });
  return l;
};
const SL = {};
const slides = (uid, k) => SL[uid + k] ??= (() => {
  const u = $u(uid);
  if (k === 'B') return [...RE[uid].flatMap((r, i, a) => { const [h, t, v, f, us] = r, e = r.ej, c = { g: (i + 1) + '. ' + h, h }, n = `Idea ${i + 1} de ${a.length}`; return [{ ...c, tag: n + (e ? '. En general' : ''), t, v, fo: f && ['', f], us }, ...(e ? [{ ...c, tag: n + '. Ejemplo con números', t: e[0], v: e[1], fo: ['Con números', e[2]] }] : [])]; }), { end: 1 }];
  if (k === 'M') return [...u.T.flatMap(t => T[t].m.map(m => memo1(T[t].t, T[t], m))), { end: 1 }];
  if (k === 'T') return [...u.T.flatMap((t, i) => topic(t, (i + 1) + '. ')),
    ...u.T.map((t, i) => ({ g: 'Resumen final', tag: `Resumen ${i + 1} de ${u.T.length}`, h: T[t].t, ps: T[t].b.filter(x => !/^[=!]/.test(x)), v: '= ' + T[t].b.filter(x => x[0] === '=').map(x => x.slice(2)).join(' ;; ') })).map(s => s.v === '= ' ? { ...s, v: '' } : s), { end: 1 }];
  return [...EJ[uid + k].flatMap((e, i) => desa(uid + k, e, i, `Ejercicio ${i + 1}: ${LVN[i].toLowerCase()}`, `Ejercicio ${i + 1} de 5. ${LVN[i]}`)), { end: 1 }];
})();
const grafico = o => `<figure>${graf(o.g, 340, o.g.h ? 220 : 300)}${o.c ? `<figcaption>${M(o.c)}</figcaption>` : ''}</figure>`;
const formula = f => f ? `<div class="enu rg x"><b>${f[0] === 'Con números' ? f[0] : 'Fórmula' + (f[0] ? '. ' + M(f[0]) : '')}</b>${M(f[1])}</div>` : '';
const slide = s => {
  if (s.lab) return `<div class="sl"><div class="tx"><span class="tag">${s.tag}</span><h2>${s.h}</h2></div>${lab()}</div>`;
  const v = s.gr ? grafico(s.gr) : s.pz ? `<div class="brd pz">${s.pz.map((x, i) => row(x, '', i === s.pz.length - 1 && !s.ans ? 'now' : '')).join('')}</div>${s.gp ? grafico(s.gp) : ''}` : s.mem ? `<button class="memo ${V.tap ? 'tap' : ''}" aria-pressed="${!!V.tap}" data-a="tapar"><span class="x">${M(s.mem)}</span><small>${V.tap ? 'Dilo de memoria y toca para comprobar' : 'Toca para taparlo y probarte'}</small></button>${vozHTML(s.voz)}` : vis(s.v);
  return `<div class="sl ${s.c || ''} ${v ? 'dos' : 'uno'}">${s.q ? `<div class="enu x">${M(s.q)}</div>` : ''}${s.rg ? `<div class="enu rg x"><b>Regla</b>${M(s.rg)}</div>` : ''}${formula(s.fo)}<div class="tx"><span class="tag">${s.tag}</span><h2>${M(s.h)}</h2>${s.t ? `<p>${s.mem ? '<b>Cómo recordarlo. </b>' : ''}${M(s.t)}</p>` : ''}${s.us ? `<p class="us1"><b>Para qué te sirve aquí. </b>${M(s.us)}</p>` : ''}${(s.ps || []).map(p => `<p>${M(p)}</p>`).join('')}${s.ans ? `<div class="ans">${M(s.ans)}</div>` : ''}${s.sig ? `<p class="sig">${M(s.sig)}</p>` : ''}${prima(s.q, s.t, s.mem, s.ans, s.sig, s.fo?.[1], s.rg, s.h, s.v?.[0] === '=' ? s.v : '', ...(s.pz || []), ...(s.ps || []))}</div>${v ? `<div class="vs">${v}</div>` : ''}</div>`;
};
const frame = (hd, p, body, foot) => `<div class="pl"><div class="ph">${hd}</div><div class="bar"><i style="width:${p}%"></i></div><div class="ps">${body}</div><div class="pf">${foot}</div></div>`;
const player = () => {
  const l = slides(V.u, V.k), u = $u(V.u), s = l[V.i], n = l.length - 1, gs = [...new Set(l.filter(x => x.g).map(x => x.g))];
  const bk = V.k === 'B' && V.bk;
  const hd = `<button class="ic" data-a="${bk ? 'volver' : 'unit:' + u.id}" aria-label="${bk ? 'Volver a donde estabas' : 'Volver al tema'}">‹</button><div class="pn"><b>${u.t}</b><span class="mut sm">${KD[V.k]}</span></div>${gs.length > 1 ? `<select id="jump" aria-label="Ir a">${gs.map(g => `<option ${s.g === g ? 'selected' : ''} ${s.end ? '' : ''}>${esc(g.replace(/\$/g, ''))}</option>`).join('')}</select>` : ''}${V.k === 'B' ? '' : `<button class="b res" data-a="res" aria-label="Resumen: lo que debes saber"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h14v18H5zM9 8h6M9 12h6M9 16h3"/></svg><span>Resumen</span></button>`}<span class="mut sm cnt">${Math.min(V.i + 1, n)} de ${n}</span>`;
  const fin = V.i >= n - 1;
  return frame(hd, 100 * V.i / n, slide(s), `${V.i ? btn('mv:-1', 'Anterior') : bk ? btn('volver', 'Volver') : ''}${btn('mv:1', !fin ? 'Siguiente' : bk ? 'Volver a donde estaba' : 'Terminar', 'p')}`);
};

/* ---------- orden recomendado dentro de un tema ---------- */
const PASOS = [['B', 'Resumen: lo que debes saber', u => 'play:' + u + ':B'], ['T', 'Aprende la teoría', u => 'play:' + u + ':T'], ['M', 'Para memorizar', u => 'play:' + u + ':M'], ['F', 'Flashcards', u => 'flash:' + u], ['R', 'Ejercicios resueltos', u => 'play:' + u + ':R'], ['P', 'Practiquemos', u => 'go:' + u]];
const hecho = (u, k) => k === 'P' ? est(u) === 3 : k === 'F' ? u.F.every(i => S.f[i]) : !!S.r['f:' + u.id + ':' + k];
/* el que sigue: el primero sin terminar después del que se acaba de terminar; si no hay, el primero pendiente */
const sigue = (u, fin) => { const n = PASOS.findIndex(p => p[0] === fin), l = PASOS.filter(p => !hecho(u, p[0])); return (l.find(p => PASOS.indexOf(p) > n) || l[0])?.[0]; };

/* ---------- vistas ---------- */
const top = () => `<div class="w top"><span>${logo}</span><span>Mate1 <small>by CCG</small></span><span>Racha <b>${streak()}</b></span><span>Puntos <b>${S.xp}</b></span></div>`;
const views = {
  play: player,
  home() {
    const k = weak(), n = S.d[day()] || 0, e = missed().length, rec = next(); V.u = rec.id;
    return `<div class="hero">${top()}<div class="w"><h1>Derivadas para Mate 1</h1></div>${map()}
<section class="sel"><div class="w"><h2>Te toca: ${rec.t}</h2><p>Toca cualquier tema de la curva para abrirlo.</p></div></section></div>
<div class="w"><section class="sec day"><div><h2>Hoy</h2><p class="mut" style="margin:6px 0">${n} de 10 respuestas</p><div class="bar"><i style="width:${Math.min(100, n * 10)}%"></i></div></div>
<div><h2>Para reforzar</h2>${k.length ? `<p style="margin:6px 0 12px">${k.slice(0, 2).map(t => T[t].t).join(' y ')}</p><div class="row">${btn('topic:' + k[0], 'Ver teoría')}${btn('miss', 'Repetir mis ' + e + (e > 1 ? ' errores' : ' error'), 'p')}</div>` : '<p class="mut" style="margin-top:6px">Cuando falles un ejercicio, aquí aparecerá la teoría que te falta.</p>'}</div></section>
<section class="sec"><h2>Cómo vas en cada tema</h2><div class="us">${U.map((u, i) => `<button class="li" data-a="unit:${u.id}"><i>${i + 1}</i><b>${u.t}</b>${chip(est(u))}<span class="bar"><i style="width:${pct(u)}%"></i></span></button>`).join('')}</div><p class="mut sm" style="margin-top:16px">Un tema queda dominado cuando resuelves bien al menos 8 de cada 10 ejercicios.</p></section></div>`;
  },
  unit() {
    const u = $u(V.u), i = U.indexOf(u), pos = k => S.r['p:' + u.id + ':' + k], sg = sigue(u, V.fin), nx = PASOS.find(p => p[0] === sg), nu = U[i + 1];
    const st = k => k === 'P' ? `${done(u)} de ${u.P.length} dominados` : k === 'F' ? due(u.id).length + ' por repasar' : hecho(u, k) ? 'Completado' : pos(k) ? `Vas en ${pos(k) + 1} de ${slides(u.id, k).length - 1}` : 'Sin empezar';
    const ds = { B: RE[u.id].slice(0, 3).map(x => M(x[0])).join(', ') + ' y más, con sus gráficas.', T: `${u.T.length} ideas desde cero. Después de cada una, sus ejemplos: ${EJ[u.id + 'E'].length} en total.`, M: 'Lo que debes saber sin mirar, sí o sí.', F: 'Comprueba si ya lo sabes de memoria.', R: '5 problemas completos, hasta nivel de práctica.', P: 'Resuélvelo tú, con pistas y solución si te trabas.' };
    const c = ([k, t, a], n) => { const ok = hecho(u, k), on = k === sg; return `<button class="mode ${on ? 'k sig' + (V.fin ? ' late' : '') : ''} ${ok ? 'ok' : ''}" data-a="${a(u.id)}" ${on ? 'aria-current="step"' : ''}><i class="num">${n + 1}</i>${on ? '<em>Sigue este</em>' : ''}<b>${t}</b><span>${ds[k]}</span><small>${ok ? '✓ ' : ''}${st(k)}</small></button>`; };
    const av = V.fin === 'P' && nx?.[0] === 'P' ? `<p class="hecho" role="status"><b>Terminaste una ronda.</b> Llevas ${done(u)} de ${u.P.length} ejercicios bien resueltos. Con ${Math.ceil(u.P.length * .8)} dominas el tema.</p>` : V.fin ? `<p class="hecho" role="status"><b>Terminaste: ${PASOS.find(p => p[0] === V.fin)[1]}.</b> ${nx ? `Ahora sigue: ${PASOS.indexOf(nx) + 1}. ${nx[1]}.` : 'Completaste todo el tema.'}</p>` : '';
    return `<div class="w sec"><div class="row"><button class="b" data-a="tab:home">‹ Ruta</button>${chip(est(u))}</div><h1 style="margin:18px 0 20px">${i + 1}. ${u.t}</h1>${av}<div class="modes m3">
${PASOS.map(c).join('\n')}</div>${!nx && nu ? `<div class="row" style="margin-top:20px">${btn('unit:' + nu.id, `Siguiente tema: ${i + 2}. ${nu.t}`, 'p')}</div>` : ''}</div>`;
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
  lab: () => frame(`<button class="ic" data-a="tab:train" aria-label="Volver">‹</button><div class="pn"><b>De la secante a la tangente</b><span class="mut sm">Laboratorio</span></div>`, 0, `<div class="sl">${lab()}</div>`, btn('tab:train', 'Volver a Entrenar')),
  theory: () => `<div class="w sec"><h1 style="margin-bottom:16px">Teoría</h1><input type="search" id="find" placeholder="Buscar: cadena, Leibniz, inversa…" aria-label="Buscar teoría" value="${esc(V.s || '').replace(/"/g, '&quot;')}"><div id="tl" class="us" style="margin-top:20px">${tlist()}</div></div>`,
  prog() {
    const q = Object.values(S.q), ok = q.reduce((a, x) => a + x[0], 0), all = ok + q.reduce((a, x) => a + x[1], 0), dom = q.filter(x => x[2]).length, D = [...Array(14)].map((_, i) => S.d[day(i - 13)] || 0), mx = Math.max(...D, 10);
    return `<div class="w sec"><h1 style="margin-bottom:20px">Tu avance</h1><div class="pg"><div><div class="day"><div><div class="big">${dom}/${Object.keys(P).length}</div><p class="mut">ejercicios dominados</p></div><div><div class="big">${all ? Math.round(100 * ok / all) + '%' : 'Sin datos'}</div><p class="mut">de aciertos en ${all} respuestas</p></div></div>
<h2 style="margin:20px 0 12px">Respuestas en 14 días</h2><div class="wk" role="img" aria-label="Respuestas por día: ${D.join(', ')}">${D.map(x => `<i style="height:${100 * x / mx}%;${x ? '' : 'background:var(--line)'}"></i>`).join('')}</div><p class="mut sm" style="display:flex;justify-content:space-between;max-width:none"><span>hace 13 días</span><span>hoy: ${D[13]}</span></p></div>
<div><h2 style="margin:0 0 6px">Simulacros</h2>${S.sim.length ? S.sim.slice(-8).reverse().map(s => `<div class="li"><i>${s.n}</i><b>${s.t}</b><span class="mut sm">${new Date(s.ts).toLocaleDateString('es-PE', { day: 'numeric', month: 'short' })}</span></div>`).join('') : '<p class="mut">Tu primera nota aparecerá aquí.</p>' + btn('simset', 'Hacer un simulacro', 'p')}
<div id="clase"></div><div id="inst"></div><h2 style="margin:28px 0 8px">Empezar de cero</h2><p class="mut">${ref ? 'Tu avance se guarda en tu cuenta y te sigue en otros equipos.' : 'Tu avance se guarda en este navegador.'}</p>${V.rs ? `<div class="row">${btn('reset', 'Sí, borrar todo mi avance', 'p')}${btn('tab:prog', 'Cancelar')}</div>` : btn('askreset', 'Borrar avance')}</div></div></div>`;
  },
  simset: () => `<div class="w n sec"><button class="b" data-a="tab:train">‹ Entrenar</button><h1 style="margin:18px 0 10px">Simulacro de práctica</h1><p>Resuelve en papel, como en la práctica calificada, y luego marca. Verás la nota y las soluciones al entregar.</p>${SC.map((s, i) => `<button class="li" data-a="sim:${i}"><i>${i + 1}</i><span><b>${s[0]}</b><br><span class="mut sm">Unidades ${s[1] + 1} a ${s[2]}</span></span><span class="b p">Empezar</span></button>`).join('')}</div>`
};
const SC = [['Definición, reglas y cadena', 0, 4], ['Exponencial, inversas e implícita', 4, 7], ['Tangentes, orden superior y razones', 7, 10], ['Teoremas y extremos', 10, 12], ['Todo el tema de derivadas', 0, 12]];
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const tlist = () => { const s = norm(V.s || ''); return U.map((u, i) => { const l = u.T.filter(t => !s || norm(u.t + ' ' + T[t].t + ' ' + T[t].g.join(' ')).includes(s)); return l.length ? `<div class="tg"><h2>${i + 1}. ${u.t}</h2>${s ? '' : `<button class="ti" data-a="play:${u.id}:B"><b>Resumen: lo que debes saber</b><span>›</span></button>`}${l.map(t => `<button class="ti" data-a="topic:${t}">${T[t].t}<span>›</span></button>`).join('')}</div>` : ''; }).join('') || '<p class="mut">No hay fichas con esas palabras.</p>'; };

/* ---------- laboratorio ---------- */
const FN = [['x²', x => x * x, [-3, 3.4], [-2, 10], 2], ['x³ − 3x', x => x ** 3 - 3 * x, [-3, 3], [-6, 6], 2], ['sen x', Math.sin, [-3.5, 3.5], [-2, 2], 1], ['eˣ', Math.exp, [-3, 3], [-2, 9], 2], ['|x|', Math.abs, [-3, 3], [-1.5, 4], 1], ['x·|x|', x => x * Math.abs(x), [-3, 3], [-6, 6], 2]];
let L = { f: 0, a: 1, h: 1 };
const lab = () => `<div class="lc"><div class="lab"><div class="l1"><p class="lh">Elige una curva y mueve los dos controles.</p><label for="lf">Curva f(x)<select id="lf">${FN.map((f, i) => `<option value="${i}" ${i === L.f ? 'selected' : ''}>${f[0]}</option>`).join('')}</select></label></div><div id="lsvg"></div><div class="l2"><label for="la"><span><b class="k1">a</b>: valor de x donde calculas la pendiente</span><input type="range" id="la" min="-2" max="2" step="0.1" value="${L.a}"></label><label for="lh"><span><b class="k2">h</b>: cuánto avanzas</span><input type="range" id="lh" min="-2" max="2" step="0.05" value="${L.h}"></label><div class="row" style="margin-top:8px">${btn('acerca', 'Acercar Q a P', 'p')}</div><div id="lout" aria-live="off"></div></div></div></div>`;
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
const hdr = (t, s, x = '') => `<button class="ic" data-a="quit" aria-label="Salir">×</button><div class="pn"><b>${t}</b><span class="mut sm">${s}</span></div>${x}`;
const opts = (id, sel, rev) => G.o[id].map((j, k) => { const c = rev ? (j === 0 ? 'g' : j === sel ? 'r' : '') : j === sel ? 'on' : ''; return `<button class="op ${c}" data-a="pick:${j}" ${rev ? 'disabled' : ''} aria-pressed="${j === sel}"><i>${'ABCD'[k]}</i><span class="x">${M(P[id].o[j][0])}</span></button>`; }).join('');
const LV = ['', 'Básico', 'Intermedio', 'Nivel práctica'];
const clock = s => (s / 60 | 0) + ':' + String(s % 60).padStart(2, '0');
const porque = id => `<p><b>Objetivo.</b> ${M(PI[id][0])}</p><p><b>Por qué este camino.</b> ${M(PI[id][1])}</p>`;
const usa = (p, n = 2) => `<div class="enu rg x"><b>${Math.min(n, p.t.length) > 1 ? 'Fórmulas que usa' : 'Fórmula que usa'}</b>${p.t.slice(0, n).map(t => M(T[t].m[0][0])).join('<br>')}</div>`;
/* pregunta ya respondida: resultado, solución o teoría, cada uno en su pantalla */
const TL = {};
const tsl = p => TL[p.id] ??= p.t.flatMap(t => topic(t)).filter(s => !s.lab);
const answered = (id, a) => {
  const p = P[id], ok = a === 0, tb = G.tb || 0, ask = `<div class="ask">${M(p.q)}</div>`;
  const tabs = `<div class="tabs" role="tablist">${['Resultado', 'Solución', 'Teoría', ...(GX[id]?.g ? ['Gráfico'] : [])].map((t, i) => `<button role="tab" aria-selected="${i === tb}" class="${i === tb ? 'on' : ''}" data-a="tb:${i}">${t}</button>`).join('')}</div>`;
  if (tb === 1) { const n = G.st || 1, z = n >= p.s.length; return tabs + `<div class="sl dos"><div class="tx">${ask}${porque(id)}${usa(p, innerWidth < 600 ? 1 : 2)}</div><div class="vs"><div class="brd sol">${steps(p.s, n)}${z ? `<div class="ans">Respuesta: ${M(p.o[0][0])}</div>` : `<div class="row">${btn('step', 'Siguiente paso', 'p')}${btn('stepall', 'Ver todo')}</div>`}</div></div></div>`; }
  if (tb === 2) { const l = tsl(p), i = G.ti || 0; return tabs + slide(l[i]) + `<div class="row mini">${btn('ti:-1', '‹ Atrás', '', i ? '' : 'disabled')}<span class="mut sm">${T[l[i].tp].t}, ${i + 1} de ${l.length}</span>${btn('ti:1', 'Avanzar ›', '', i < l.length - 1 ? '' : 'disabled')}</div>`; }
  if (tb === 3) return tabs + `<div class="sl dos"><div class="tx">${ask}<div class="ans">Respuesta: ${M(p.o[0][0])}</div><p class="sig">${M(GX[id].c)}</p>${prima(p.q, p.o[0][0], GX[id].c)}</div><div class="vs">${grafico({ g: GX[id].g })}</div></div>`;
  return tabs + `<div class="sl dos"><div class="tx">${ask}<div class="fb ${ok ? 'g' : 'r'}"><h2>${ok ? 'Correcto' : 'Todavía no'}</h2><p>${ok ? 'Por qué funciona: ' + M(PI[id][1]) : a > 0 ? M(p.o[a][1]) : 'Está bien no saberlo aún. Mira la solución y la teoría.'}</p>${ok ? '' : `<div class="row">${btn('tb:1', 'Ver solución', 'p')}${btn('tb:2', 'Ver teoría')}</div>`}</div>${GX[id] && !GX[id].g ? `<p class="sig">${M(GX[id].c)}</p>` : ''}</div><div class="vs">${opts(id, a, 1)}</div></div>`;
};
const end = (t, sub, extra = '', b = '', sal = '') => frame(hdr('Resultado', G.t || ''), 100, `<div class="sl uno"><div class="tx"><h1>${t}</h1><p>${sub}</p>${extra}</div></div>`, `${b}${sal || btn('quit', 'Terminar', 'p')}`);
const ses = {
  prac() {
    if (G.i >= G.q.length) {
      const w = [...new Set((G.bad || []).map(i => P[i].t[0]))];
      return end(G.bad?.length ? 'Sesión terminada' : 'Sesión perfecta', `Acertaste ${G.ok} de ${G.n} al primer intento.`, w.length ? `<p><b>Repasa esto:</b></p><div class="row">${w.map(t => btn('topic:' + t, T[t].t)).join('')}</div>` : '<p>Sube la exigencia: prueba un simulacro o la siguiente unidad.</p>', G.u ? btn('go:' + G.u, 'Otra ronda') : '', G.u && btn('fin:P', 'Volver al tema', 'p'));
    }
    const id = G.q[G.i], p = P[id], h = hdr(p.u.t, `Practiquemos. ${LV[p.n]}${G.re?.includes(G.i) ? '. Segundo intento' : ''}`, `<span class="mut sm cnt">${G.i + 1} de ${G.q.length}</span>`), pc = 100 * G.i / G.q.length;
    if (G.rev) return frame(h, pc, answered(id, G.a), btn('next', 'Continuar', 'p'));
    return frame(h, pc, `<div class="sl dos"><div class="tx"><div class="ask">${M(p.q)}</div>${G.hint ? `<div class="hint">${porque(id)}<p><b>Primer paso.</b> ${M(p.s[0])}</p></div>${usa(p, innerWidth < 600 ? 1 : 2)}` : ''}</div><div class="vs">${opts(id, G.a)}</div></div>`, `${G.hint ? '' : btn('hint', 'Pista')}${G.a === undefined ? btn('dunno', 'No lo sé') : ''}${btn('check', 'Comprobar', 'p', G.a === undefined ? 'disabled' : '')}`);
  },
  sim() {
    if (G.fin) {
      if (G.rv >= 0) return frame(hdr('Pregunta ' + (G.rv + 1), P[G.q[G.rv]].u.t), 100, answered(G.q[G.rv], G.r[G.q[G.rv]] ?? -1), btn('rv:-1', 'Volver a mi nota', 'p'));
      return end('Nota: ' + G.nota, `${G.nota / 2} de 10 correctas. ${G.nota >= 17 ? 'Estás para la práctica.' : G.nota >= 11 ? 'Buen avance: corrige los fallos y repite.' : 'Revisa las soluciones y la teoría antes de repetir.'}`, `<p><b>Toca una pregunta para ver su solución:</b></p><div class="dots">${G.q.map((q, i) => `<button class="${G.r[q] === 0 ? 'si' : 'no'}" data-a="rv:${i}" aria-label="Pregunta ${i + 1}, ${G.r[q] === 0 ? 'correcta' : 'incorrecta'}">${i + 1} ${G.r[q] === 0 ? '✓' : '×'}</button>`).join('')}</div>`);
    }
    const id = G.q[G.i], n = Object.keys(G.r).length;
    return frame(hdr('Simulacro', G.t, `<b id="clk">${clock(left())}</b>`), 10 * n, `<div class="dots">${G.q.map((q, i) => `<button data-a="jump:${i}" class="${G.r[q] !== undefined ? 'd' : ''} ${i === G.i ? 'on' : ''}" aria-label="Pregunta ${i + 1}">${i + 1}</button>`).join('')}</div><div class="sl dos"><div class="tx"><div class="ask">${M(P[id].q)}</div></div><div class="vs">${opts(id, G.r[id])}</div></div>`, G.sure ? `<span>Te faltan ${10 - n}. ¿Entregar así?</span>${btn('nosure', 'Seguir')}${btn('deliver', 'Entregar', 'p')}` : `${G.i < 9 ? btn('jump:' + (G.i + 1), 'Siguiente') : ''}${btn('deliver', 'Entregar práctica', 'p')}`);
  },
  flash() {
    if (G.i >= G.q.length) return end('Mazo al día', G.q.length ? `Repasaste ${G.q.length} ${G.q.length > 1 ? 'tarjetas' : 'tarjeta'}. Las que no sabías vuelven hoy; las demás, en unos días.` : 'No hay tarjetas pendientes por ahora.', '', G.q.length ? '' : btn('flashall:' + (G.u || ''), 'Repasar igual'));
    const c = F[G.q[G.i]];
    return frame(hdr('Flashcards', c.u.t, `<span class="mut sm cnt">${G.i + 1} de ${G.q.length}</span>`), 100 * G.i / G.q.length, `<div class="sl cen"><button class="card ${G.v ? 'v' : ''}" data-a="flip"><span class="x">${M(G.v ? c.b : c.a)}</span><small>${G.v ? 'Toca para ver otra vez la pregunta' : 'Piensa la respuesta, dila en voz alta y toca para comprobar'}</small></button>${G.v ? `<div class="exp"><div><h2>Qué significa</h2><p>${M(c.c)}</p>${prima(c.a, c.b, c.c)}</div>${c.g ? fig(c.g) : ''}</div>` : prima(c.a)}</div>`, G.v ? btn('fc:0', 'No la sabía') + btn('fc:1', 'La sabía', 'p') : btn('flip', 'Mostrar respuesta', 'p'));
  },
  bolt() {
    if (left() <= 0) return end(G.ok + ' aciertos', G.ok && G.ok >= (S.best.bolt || 0) ? 'Es tu mejor marca.' : 'Tu récord es ' + (S.best.bolt || 0) + '.', G.w?.length ? '<p><b>Para memorizar:</b></p><div class="brd">' + G.w.slice(0, 5).map(i => row('\\left(' + RP[i][0] + '\\right)\'=' + RP[i][1])).join('') + '</div>' : '', btn('bolt', 'Otra vez'));
    return frame(hdr('Relámpago', G.ok + ' aciertos', `<b id="clk">${clock(left())}</b>`), 100 * left() / 60, `<div class="sl cen"><div class="card" style="min-height:130px;margin-bottom:16px">${K(RP[G.c][0], 1)}</div><div class="par">${G.l.map(j => `<button class="op ${G.x === j ? 'r' : ''}" data-a="bp:${j}">${K(RP[j][1])}</button>`).join('')}</div></div>`, '<span class="mut">Elige la derivada. Un error resta 3 segundos.</span>');
  },
  pair() {
    if (G.m.length === 10) return end('Completado en ' + G.s + ' s', 1000 - (S.best.pair || 0) === G.s ? 'Es tu mejor tiempo.' : 'Tu récord es ' + (1000 - S.best.pair) + ' s.', '', btn('pair', 'Otra vez'));
    return frame(hdr('Parejas', 'Une cada función con su derivada'), 10 * G.m.length, `<div class="sl cen"><div class="par">${[0, 1, 2, 3, 4].flatMap(r => [[0, G.l[r]], [1, G.r[r]]]).map(([s, j]) => { const k = s + '-' + j; return `<button class="op ${G.m.includes(k) ? 'g' : G.x?.includes(k) ? 'r' : G.p === k ? 'on' : ''}" data-a="pp:${k}" ${G.m.includes(k) ? 'disabled' : ''}>${K(RP[j][s])}</button>`; }).join('')}</div></div>`, '<span class="mut">Izquierda: función. Derecha: derivada.</span>');
  },
  hunt() {
    if (G.i >= G.q.length) return end(G.ok + ' de ' + G.q.length, 'Detectar errores ajenos te entrena para revisar los tuyos antes de entregar.', '', btn('hunt', 'Otra vez'));
    const c = C[G.q[G.i]], v = G.a !== undefined;
    return frame(hdr('Caza el error', '¿Qué paso está mal?', `<span class="mut sm cnt">${G.i + 1} de ${G.q.length}</span>`), 100 * G.i / G.q.length, `<div class="sl dos"><div class="tx"><div class="ask">${M(c.q)}</div>${v ? `<div class="fb ${G.a === c.x ? 'g' : 'r'}"><h2>${G.a === c.x ? 'Bien visto' : 'El error está en el paso ' + (c.x + 1)}</h2><p>${M(c.w)}</p></div>` : ''}</div><div class="vs">${c.s.map((s, i) => `<button class="op ${v ? (i === c.x ? 'g' : i === G.a ? 'r' : '') : ''}" data-a="hp:${i}" ${v ? 'disabled' : ''}><i>${i + 1}</i><span class="x">${M(s)}</span></button>`).join('')}</div></div>`, v ? btn('hn', 'Continuar', 'p') : '<span class="mut">Toca el paso equivocado.</span>');
  }
};
const left = () => Math.max(0, Math.round((G.end - Date.now()) / 1000));
const draw4 = () => { G.c = shuf([...RP.keys()].filter(i => i !== G.c))[0]; G.l = shuf([G.c, ...shuf([...RP.keys()].filter(i => i !== G.c)).slice(0, 3)]); G.x = null; };
const finish = () => { if (G.fin) return; let ok = 0; for (const id of G.q) { const r = G.r[id] === 0; ok += r; if (G.r[id] !== undefined) mark(id, r); } G.nota = ok * 2; G.fin = 1; S.sim.push({ ts: Date.now(), n: G.nota, t: G.t }); save(); };
setInterval(() => {
  if (!G?.end || G.fin || (G.k === 'bolt' && G.saved)) return;
  const c = document.getElementById('clk'); if (c) c.textContent = clock(left());
  if (G.k === 'bolt') { const b = document.querySelector('.pl>.bar i'); if (b) b.style.width = 100 * left() / 60 + '%'; }
  if (left() <= 0) { if (G.k === 'sim') finish(); else { G.saved = 1; S.best.bolt = Math.max(S.best.bolt || 0, G.ok); if (G.ok) tick(); } paint(1); }
}, 500);

/* ---------- avisos ---------- */
const dlg = document.createElement('dialog'); document.body.append(dlg);
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
const sheet = h => { dlg.innerHTML = h; dlg.showModal(); };

/* ---------- acciones ---------- */
/* la teoría creció con los ejemplos: ajusta la posición que ya estaba guardada */
const N3 = ['Cómo es la gráfica de una recta', 'Cómo dibujar una recta', '$f(x)=mx+b$'], N4 = ['Ejemplo: la recta $f(x)=2x+1$'], N5 = ['Qué significa "$h$ tiende a cero"', 'Cómo se escribe un límite'];
/* versión en la que apareció cada pantalla: así se corrige la posición guardada cuando se insertan pantallas */
const ver = s => N5.includes(s.h) ? 5 : N4.includes(s.h) ? 4 : N3.includes(s.h) || N3.includes(s.mem) ? 3 : s.ej ? 2 : 0;
const migra = o => {
  const r = o.r || (o.r = {}); if (r.v5) return o;
  const cur = r.v4 ? 4 : r.v3 ? 3 : r.v2 ? 2 : 1;
  for (const u of U) {
    const b = 'p:' + u.id + ':B'; if (cur < 4 && r[b]) r[b] = Math.max(0, slides(u.id, 'B').findIndex(s => s.g?.startsWith(r[b] + 1 + '. ')));
    for (const q of 'TM') { const k = 'p:' + u.id + ':' + q, n = r[k]; if (n) { const l = slides(u.id, q), v = l.filter(s => ver(s) <= cur); r[k] = Math.max(0, l.indexOf(v[Math.min(n, v.length - 1)])); } }
  }
  r.v2 = r.v3 = r.v4 = r.v5 = 1; return o;
};
const save1 = () => { const k = V.u + ':' + V.k, n = slides(V.u, V.k).length - 1; if (V.i >= n) { S.r['f:' + k] = 1; S.r['p:' + k] = 0; } else S.r['p:' + k] = V.i; save(); };
const show = (u, k, i) => { G = null; V = { v: 'play', u, k, i, bk: k === 'B' && V.bk }; save1(); paint(1); };
const busySim = f => { if (G?.k === 'sim' && !G.fin) { A._f = f; sheet(`<h2>¿Salir del simulacro?</h2><p>Perderás lo que respondiste y no habrá nota.</p><div class="row">${btn('shut', 'Seguir resolviendo', 'p')}${btn('leave', 'Salir')}</div>`); return true; } };
const A = {
  tab: v => { if (busySim(() => A.tab(v))) return; V = { v, u: next().id }; G = null; paint(1); },
  unit: u => { if (busySim(() => A.unit(u))) return; V = { v: 'unit', u }; G = null; paint(1); },
  play: v => { const [u, k] = v.split(':'); show(u, k, Math.min(S.r['p:' + u + ':' + k] || 0, slides(u, k).length - 2)); },
  fin: k => { V = { v: 'unit', u: G?.u || V.u, fin: k }; G = null; paint(1); },
  res: () => { V.bk = [V.k, V.i]; show(V.u, 'B', 0); }, volver: () => { const [k, i] = V.bk; show(V.u, k, i); },
  topic: t => { const u = T[t].u.id; show(u, 'T', slides(u, 'T').findIndex(s => s.tp === t)); },
  mv: d => { const n = slides(V.u, V.k).length - 1; V.i = Math.max(0, Math.min(n, V.i + +d)); V.tap = 0; clearInterval(L.t); save1(); if (V.i < n) paint(1); else if (V.k === 'B' && V.bk) A.volver(); else A.fin(V.k); },
  tapar: () => { V.tap = !V.tap; paint(); },
  go: u => practice($u(u)), mix: () => { const l = shuf(U).slice(0, 8).map(u => shuf(u.P).sort((a, b) => (S.q[a]?.[2] || 0) - (S.q[b]?.[2] || 0))[0]); start({ k: 'prac', t: 'Mezcla', q: l }); },
  miss: () => { const m = missed(); if (m.length) start({ k: 'prac', t: 'Mis errores', q: shuf(m).slice(0, 8) }); else sheet(`<h2>Sin errores pendientes</h2><p>Cuando falles un ejercicio quedará guardado aquí hasta que lo resuelvas bien.</p><div class="row">${btn('shut', 'Entendido', 'p')}</div>`); },
  acerca: () => { clearInterval(L.t); L.t = setInterval(() => { L.h = Math.abs(L.h) < .06 ? 0 : Math.round(L.h * .8 * 100) / 100; const e = document.getElementById('lh'); if (e) e.value = L.h; drawLab(); if (!L.h || !e) clearInterval(L.t); }, 260); },
  lab: () => A.tab('lab'), simset: () => A.tab('simset'),
  sim: i => { const s = SC[i], us = U.slice(s[1], s[2]); let l = [], r = 0; const pool = us.map(u => shuf(u.P).sort((a, b) => (P[b].n > 1) - (P[a].n > 1))); while (l.length < 10) { for (const p of shuf(pool)) if (p[r] && l.length < 10) l.push(p[r]); r++; } start({ k: 'sim', t: s[0], q: l.sort((a, b) => P[a].n - P[b].n), r: {}, end: Date.now() + 36e5 }); },
  jump: i => { G.i = +i; G.sure = 0; paint(1); }, nosure: () => { G.sure = 0; paint(); }, deliver: () => { if (Object.keys(G.r).length < 10 && !G.sure) { G.sure = 1; return paint(); } finish(); paint(1); },
  rv: i => { G.rv = +i; G.tb = 0; G.st = 1; G.ti = 0; paint(1); },
  pick: j => { if (G.k === 'sim') G.r[G.q[G.i]] = +j; else G.a = +j; paint(); },
  hint: () => { G.hint = 1; paint(); }, dunno: () => { G.a = -1; A.check(); },
  check: () => { const id = G.q[G.i], ok = G.a === 0, re = G.re?.includes(G.i); G.rev = 1; G.st = 1; G.tb = 0; G.ti = 0; mark(id, ok); if (!re) { G.n++; if (ok) G.ok++; else { (G.bad ||= []).push(id); (G.re ||= []).push(G.q.length); G.q.push(id); } } paint(1); },
  tb: i => { G.tb = +i; paint(1); }, ti: d => { G.ti = Math.max(0, Math.min(tsl(P[G.k === 'sim' ? G.q[G.rv] : G.q[G.i]]).length - 1, (G.ti || 0) + +d)); V.tap = 0; paint(1); },
  step: () => { G.st = (G.st || 1) + 1; paint(); }, stepall: () => { G.st = 99; paint(); },
  next: () => { G.i++; G.a = undefined; G.rev = G.hint = G.st = G.tb = G.ti = 0; if (G.q[G.i]) G.o[G.q[G.i]] = order(G.q[G.i]); paint(1); },
  flash: u => start({ k: 'flash', u, q: shuf(due(u)).slice(0, 15), o: {} }), flashall: u => start({ k: 'flash', u, q: shuf(Object.keys(F).filter(i => !u || F[i].u.id === u)).slice(0, 15), o: {} }),
  flip: () => { G.v = !G.v; paint(); }, fc: k => { const id = G.q[G.i], b = +k ? Math.min((S.f[id]?.[0] || 0) + 1, 6) : 0; S.f[id] = [b, day(b ? 2 ** (b - 1) : 0)]; if (+k) S.xp += 2; tick(); G.i++; G.v = false; if (G.u && G.i >= G.q.length) A.fin('F'); else paint(1); },
  bolt: () => { G = { k: 'bolt', ok: 0, end: Date.now() + 6e4, w: [] }; draw4(); paint(1); },
  bp: j => { if (left() <= 0) return; if (+j === G.c) { G.ok++; S.xp += 3; draw4(); } else { G.x = +j; if (!G.w.includes(G.c)) G.w.push(G.c); G.end -= 3000; } paint(); },
  pair: () => { const l = shuf([...RP.keys()]).slice(0, 5); G = { k: 'pair', l: shuf(l), r: shuf(l), m: [], t0: Date.now() }; paint(1); },
  pp: k => { G.x = null; const [s, j] = k.split('-'); if (!G.p || G.p[0] === s) G.p = k; else { if (G.p.split('-')[1] === j) G.m.push(k, G.p); else G.x = [k, G.p]; G.p = null; } if (G.m.length === 10) { G.s = Math.min(999, Math.round((Date.now() - G.t0) / 1000)); S.best.pair = Math.max(S.best.pair || 0, 1000 - G.s); S.xp += 10; tick(); } paint(); },
  hunt: () => { G = { k: 'hunt', i: 0, ok: 0, q: shuf([...C.keys()]).slice(0, 8) }; paint(1); },
  hp: i => { G.a = +i; if (G.a === C[G.q[G.i]].x) { G.ok++; S.xp += 10; } tick(); paint(); }, hn: () => { G.i++; G.a = undefined; if (G.i >= G.q.length) { S.best.hunt = Math.max(S.best.hunt || 0, G.ok); save(); } paint(1); },
  shut: () => dlg.close(), leave: () => { dlg.close(); G = null; A._f(); },
  quit: () => { const u = G.u; if (busySim(() => A.tab('train'))) return; if (u) A.unit(u); else A.tab('train'); },
  askreset: () => { V.rs = 1; paint(); }, reset: () => { S = { ...blank(), z: Date.now() }; save(); A.tab('home'); }
};
const IC = { home: ['Ruta', 'M3 20C13 20 10 5 21 5M6 21 17 3'], train: ['Entrenar', 'M13 2 4 14h7l-1 8 9-12h-7z'], theory: ['Teoría', 'M12 6C9 4 5 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-2-1-6-1-9 1zM12 6v14'], prog: ['Avance', 'M4 20v-6M10 20V9M16 20v-9M21 20V4'] };
/* ajusta letra y gráficos para que la idea entre en la pantalla sin desplazarse */
const fit = () => {
  const s = document.querySelector('.ps'); if (!s) return;
  s.style.removeProperty('--fs'); s.style.setProperty('--fk', 1);
  let f = parseFloat(getComputedStyle(s).getPropertyValue('--fs')), k = 1;
  const over = () => s.scrollHeight > s.clientHeight + 1, wide = () => [...s.querySelectorAll('.x')].some(e => e.scrollWidth > e.clientWidth + 1), top = f * (innerWidth > 899 ? 1.35 : 1.15), set = v => s.style.setProperty('--fs', v + 'px');
  if (!over() && !s.querySelector('.lab')) { while (f < top) { set(f + 1); if (over() || wide()) { set(f); break; } f++; } return; }
  while (s.scrollHeight > s.clientHeight + 1 && f > 12.5) { f -= .5; k = Math.max(.45, k - .07); s.style.setProperty('--fs', f + 'px'); s.style.setProperty('--fk', k); }
};
let seen;
const paint = topv => {
  vozCalla();
  const mx = document.getElementById('map')?.scrollLeft, full = !!G || V.v === 'play' || V.v === 'lab', tab = V.v === 'unit' || (G ? G.u : V.v === 'play') ? 'home' : G || /lab|simset/.test(V.v) ? 'train' : V.v;
  document.body.className = full ? 'ses' : '';
  app.innerHTML = G ? ses[G.k]() : views[V.v]();
  ls(KEY + '-ses', G && !G.fin ? G : null);
  nav.innerHTML = Object.entries(IC).map(([k, [t, d]]) => `<button data-a="tab:${k}" class="${tab === k ? 'on' : ''}" ${tab === k ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>${t}</button>`).join('');
  const m = document.getElementById('map');
  if (m) { if (mx !== undefined) m.scrollLeft = mx; const i = U.findIndex(u => u.id === V.u), x = (62 + i * 1056 / (U.length - 1)) / 1180 * m.scrollWidth - m.clientWidth / 2; seen ? m.scrollTo({ left: x, behavior: 'smooth' }) : m.scrollLeft = x; seen = 1; }
  drawLab(); vozLista(); fit();
  if (topv) scrollTo(0, 0);
  if (V.fin && !G) document.querySelector('.sig')?.scrollIntoView({ block: 'nearest' });
  window.pintaInstalar?.(); window.pintaClase?.();
};
const act = s => { const i = s.indexOf(':'); i < 0 ? A[s]() : A[s.slice(0, i)](s.slice(i + 1)); };
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) act(b.dataset.a); });
document.addEventListener('keydown', e => {
  if (e.target.matches('input,select') || dlg.open) return;
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('g[data-a]')) { e.preventDefault(); return act(e.target.dataset.a); }
  const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
  if (d && !G && V.v === 'play') return d > 0 && V.i >= slides(V.u, V.k).length - 2 ? undefined : A.mv(d);
  if (d && G?.tb === 2) return A.ti(d);
  if (!G) return;
  const n = 'abcd'.indexOf(e.key.toLowerCase()), k = n >= 0 && e.key.length === 1 ? n : '1234'.indexOf(e.key);
  if (k >= 0 && e.key.length === 1) document.querySelectorAll('.ps .op')[k]?.click();
  else if (e.key === 'Enter' && !e.target.matches('button')) document.querySelector('.pf .b.p:not([disabled])')?.click();
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'jump') { const l = slides(V.u, V.k), g = [...new Set(l.filter(x => x.g).map(x => x.g))][t.selectedIndex]; return show(V.u, V.k, l.findIndex(x => x.g === g)); }
  if (t.id === 'find') { V.s = t.value; document.getElementById('tl').innerHTML = tlist(); }
  if (t.id === 'lf') L.f = +t.value; if (t.id === 'la') L.a = +t.value; if (t.id === 'lh') L.h = +t.value;
  if (/^l[fah]$/.test(t.id)) { clearInterval(L.t); drawLab(); }
});
addEventListener('resize', fit); document.fonts?.ready.then(fit);
if (G && (!ses[G.k] || (G.k !== 'pair' && !G.q) || G.k === 'bolt')) G = null;
/* resumen del avance para el modo clase (clase.js) */
window.MATE = {
  ir: v => A.tab(v),
  avance: () => {
    const q = Object.entries(S.q).filter(([i]) => P[i]), ok = q.reduce((a, [, x]) => a + x[0], 0), no = q.reduce((a, [, x]) => a + x[1], 0), c = {};
    for (const [i, x] of q) if (x[1]) c[P[i].t[0]] = (c[P[i].t[0]] || 0) + x[1];
    return { temas: U.map(pct), total: Math.round(100 * q.filter(([, x]) => x[2]).length / Object.keys(P).length), aciertos: ok + no ? Math.round(100 * ok / (ok + no)) : 0, respuestas: ok + no, fallas: Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([t, n]) => `${T[t].t} (${n})`).join(', ') };
  }
};
migra(S); save();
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
    if (s.exists) S = merge(S, migra(JSON.parse(JSON.stringify(s.data()))));
    S = JSON.parse(JSON.stringify(S)); ref = r; save();
    if (!G && V.v === 'home') paint();
  } catch { /* sin cuenta: queda en este navegador */ }
})();
}
