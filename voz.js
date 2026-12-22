/* Lee en voz alta las fórmulas. Usa la voz del equipo (prefiere español de Perú);
   si no hay, y la página está en Claude, usa la voz de Claude. */
{
  const LEE = {};
  for (const l of window.VOZ.split('\n')) { const i = l.indexOf(' '); if (i > 0) LEE[l.slice(0, i)] = l.slice(i + 1).split(' | '); }
  const VEL = [['Muy lento', .5, .7], ['Lento', .72, .8], ['Normal', .95, 1], ['Rápido', 1.3, 1.35]];
  const KV = 'tangente-v1-vel', ss = window.speechSynthesis;
  const ORD = ['es-PE', 'es-419', 'es-US', 'es-MX', 'es-CO', 'es-CL', 'es-BO', 'es-EC', 'es-AR', 'es'];
  let vel = 2, turno = 0, claudeVoz = null, usando = [];
  try { const v = parseInt(localStorage.getItem(KV), 10); if (v >= 0 && v < 4) vel = v; } catch { /* sin memoria */ }
  const voz = () => {
    const l = (ss?.getVoices() || []).filter(v => /^es/i.test(v.lang)), c = v => v.lang.replace('_', '-');
    for (const o of ORD) { const m = l.filter(v => c(v) === o || (o === 'es' && c(v).startsWith('es'))); if (m.length) return m.find(v => /natural|neural|premium|enhanced|mejorada/i.test(v.name)) || m.find(v => v.localService) || m[0]; }
    return null;
  };
  const pais = v => { const r = v.lang.replace('_', '-').split('-')[1]; if (r === '419') return 'Latinoamérica'; try { return r ? new Intl.DisplayNames(['es'], { type: 'region' }).of(r.toUpperCase()) : ''; } catch { return r || ''; } };
  const nota = t => { const n = document.getElementById('vnota'); if (n) n.textContent = t; };
  const pinta = (on, i = -1) => {
    const b = document.getElementById('vplay'); if (!b) return;
    b.querySelector('span').textContent = on ? 'Detener' : 'Escuchar';
    b.querySelector('path').setAttribute('d', on ? 'M6 6h12v12H6z' : 'M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11');
    b.dataset.on = on ? 1 : '';
    document.querySelectorAll('.lee span').forEach((s, j) => s.classList.toggle('ya', on && (i < 0 || i === j)));
  };
  const calla = () => { turno++; usando = []; try { ss?.cancel(); } catch { /* nada */ } try { claudeVoz?.stop?.(); } catch { /* nada */ } pinta(false); };
  const pausa = ms => new Promise(r => setTimeout(r, ms));
  /* una frase con la voz del equipo */
  const dice = (t, r) => new Promise((ok, no) => {
    const u = new SpeechSynthesisUtterance(t), v = voz(); usando.push(u);
    if (v) u.voice = v; u.lang = v ? v.lang.replace('_', '-') : 'es-PE'; u.rate = r;
    const espera = setTimeout(() => no(new Error('mudo')), 5000);
    u.onstart = () => clearTimeout(espera);
    u.onend = () => { clearTimeout(espera); ok(); };
    u.onerror = e => { clearTimeout(espera); no(new Error(e.error)); };
    ss.speak(u);
  });
  const lee = async id => {
    calla();
    const yo = turno, f = LEE[id], [, r, rc] = VEL[vel], partes = vel < 2, trozos = partes ? f : [f.join(', ')];
    const v = voz(), hay = ss && (v || !ss.getVoices().length);
    let usa = hay ? 'equipo' : claudeVoz ? 'claude' : '';
    if (!usa) return nota('Este equipo no tiene una voz en español. Puedes instalarla en los ajustes de texto a voz.');
    for (let i = 0; i < trozos.length; i++) {
      if (yo !== turno) return;
      pinta(true, partes ? i : -1);
      try {
        if (usa === 'equipo') { try { await dice(trozos[i], r); } catch (e) { if (yo !== turno) return; if (!claudeVoz) throw e; ss.cancel(); usa = 'claude'; } }
        if (usa === 'claude') { nota('Usando la voz de Claude.'); await claudeVoz.speak(trozos[i], { rate: rc }); }
      } catch { if (yo === turno) { pinta(false); nota('No se pudo reproducir el audio en este equipo. Puedes leer el texto.'); } return; }
      if (yo === turno && partes) await pausa(vel ? 200 : 600);
    }
    if (yo === turno) pinta(false);
  };
  const quien = () => { const v = voz(); nota(!v ? '' : /PE$/i.test(v.lang) ? 'Voz: español de Perú.' : `Tu equipo no tiene voz peruana; se usa español${pais(v) ? ' de ' + pais(v) : ''}.`); };
  window.vozHTML = id => !LEE[id] ? '' : `<div class="voz" data-v="${id}"><div class="row"><button class="b p" id="vplay"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/></svg><span>Escuchar</span></button><div class="vel" role="group" aria-label="Velocidad">${VEL.map((x, i) => `<button data-vel="${i}" aria-pressed="${i === vel}">${x[0]}</button>`).join('')}</div></div><p class="lee"><b>Se lee: </b>${LEE[id].map((t, i) => `<span>${t}</span>`).join(', ')}.</p><small id="vnota" class="mut" role="status"></small></div>`;
  window.vozLista = quien; window.vozCalla = calla; window.LEE = LEE;
  document.addEventListener('click', e => {
    const c = e.target.closest('.voz'); if (!c) return;
    const b = e.target.closest('[data-vel]');
    if (b) { vel = +b.dataset.vel; try { localStorage.setItem(KV, vel); } catch { /* sin memoria */ } c.querySelectorAll('[data-vel]').forEach(x => x.setAttribute('aria-pressed', x === b)); lee(c.dataset.v); }
    else if (e.target.closest('#vplay')) e.target.closest('#vplay').dataset.on ? calla() : lee(c.dataset.v);
  });
  ss?.addEventListener?.('voiceschanged', quien);
  document.addEventListener('visibilitychange', () => { if (document.hidden) calla(); });
  (async () => { try { claudeVoz = await window.claude?.use?.('tts') || null; } catch { /* solo en Claude */ } })();
}
