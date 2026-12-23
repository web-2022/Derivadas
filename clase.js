/* Modo clase: el alumno escribe su nombre y el código de su profesor, y acepta que vea su avance.
   Los datos van a la hoja de Google del profesor (profesor/hoja-de-clase.gs).
   Mientras HOJA esté vacía, el modo clase no aparece y no se envía nada. */
{
  const HOJA = ''; // dirección que termina en /exec
  const KC = 'tangente-v1-clase', lee = () => { try { return JSON.parse(localStorage.getItem(KC)); } catch { return null; } };
  const pon = v => { try { v ? localStorage.setItem(KC, JSON.stringify(v)) : localStorage.removeItem(KC); } catch { /* sin memoria */ } };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  let C = lee(), aviso = '', ocupado = false, reloj = 0, ult = '';
  const url = new URL(location.href), inv = (url.searchParams.get('clase') || '').slice(0, 40);

  const manda = async d => {
    const r = await fetch(HOJA, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d), signal: AbortSignal.timeout?.(25000) });
    return (await r.json()).r;
  };
  const datos = () => ({ accion: 'avance', id: C.id, nombre: C.n, codigo: C.c, acepta: true, ...window.MATE.avance() });
  /* envía solo si algo cambió; si no hay internet, queda pendiente */
  const envia = async () => {
    if (!HOJA || !C || ocupado) return;
    if (C.sale) { ocupado = true; try { if (await manda({ accion: 'borrar', id: C.id }) === 'ok') { C = null; pon(null); aviso = 'Listo: tu fila se borró de la lista de tu profesor.'; } } catch { /* se reintenta al volver la conexión */ } ocupado = false; return window.pintaClase(); }
    const d = datos(), k = JSON.stringify(d); if (k === ult || k === C.k) return;
    ocupado = true;
    try {
      const r = await manda(d);
      if (r === 'ok') { ult = k; C.k = k; C.f = Date.now(); delete C.e; } else C.e = r;
      pon(C);
    } catch { /* se reintenta después */ }
    ocupado = false; window.pintaClase();
  };
  window.claseCambio = () => { if (!HOJA || !C) return; clearTimeout(reloj); reloj = setTimeout(envia, 15000); };

  const ER = { codigo: 'Ese código no es válido. Revísalo con tu profesor.', lleno: 'La lista de la clase está llena. Avísale a tu profesor.', datos: 'Escribe tu nombre completo.', error: 'La hoja no respondió bien. Intenta otra vez en unos minutos.' };
  window.pintaClase = () => {
    const d = document.getElementById('clase'); if (!d || !HOJA) return;
    const t = '<h2 style="margin:28px 0 8px">Mi clase</h2>', av = aviso ? `<p class="hecho" role="status">${esc(aviso)}</p>` : '';
    if (C?.sale) { d.innerHTML = t + '<p class="mut">Ya no compartes tu avance. Tu fila se borrará de la lista de tu profesor en cuanto haya internet.</p>'; return; }
    if (C) {
      d.innerHTML = t + av + `<p>Compartes tu avance con tu profesor como <b>${esc(C.n)}</b>.</p><p class="mut sm">${C.e ? ER[C.e] || ER.error : C.f ? 'Último envío: ' + new Date(C.f).toLocaleString('es-PE', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) : 'Se enviará cuando haya internet.'} Ve tu nombre, tu porcentaje por tema, cuántos ejercicios respondiste y aciertas, dónde fallas más y tu última actividad.</p><button class="b" data-c="sale">Dejar de compartir y borrar mis datos</button>`;
      return;
    }
    d.innerHTML = t + av + `<p class="mut">Si tu profesor te dio un código, puedes compartirle tu avance. Es opcional: la app funciona igual sin esto.</p>
<form id="fclase"><label>Tu nombre y apellido<input name="n" maxlength="60" autocomplete="name" required minlength="2"></label><label>Código de la clase<input name="c" maxlength="40" autocomplete="off" autocapitalize="characters" required value="${esc(inv)}"></label>
<label class="acepto"><input type="checkbox" name="a" required><span>Acepto que mi profesor vea mi nombre, mi porcentaje por tema, cuántos ejercicios respondo y acierto, dónde fallo más y la fecha de mi última actividad. Se guarda en una hoja de Google de mi profesor. Puedo dejar de compartir y borrar mis datos cuando quiera. Si tengo menos de 14 años, mi papá, mamá o apoderado lo autorizó.</span></label>
<button class="b p" type="submit">Unirme a la clase</button></form>`;
  };
  document.addEventListener('submit', async e => {
    if (e.target.id !== 'fclase') return;
    e.preventDefault(); if (ocupado) return;
    const f = e.target, b = f.querySelector('button'); if (!f.a.checked) return;
    const nuevo = { id: crypto.randomUUID?.() || [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, '0')).join(''), n: f.n.value.trim(), c: f.c.value.trim().toUpperCase(), a: new Date().toISOString() };
    const di = x => { let p = f.querySelector('.err'); if (!p) { p = document.createElement('p'); p.className = 'err'; p.setAttribute('role', 'alert'); f.append(p); } p.textContent = x; };
    b.disabled = true; b.textContent = 'Uniéndote…'; ocupado = true; C = nuevo; const d0 = datos(); C = null; let r;
    try { r = await manda(d0); } catch { r = 'red'; }
    ocupado = false; b.disabled = false; b.textContent = 'Unirme a la clase';
    if (r !== 'ok') return di(r === 'red' ? 'No se pudo conectar. Revisa tu internet e intenta otra vez.' : ER[r] || ER.error);
    C = { ...nuevo, k: JSON.stringify(d0), f: Date.now() }; pon(C); aviso = 'Listo: ya estás en la clase.'; window.pintaClase();
  });
  document.addEventListener('click', e => { if (e.target.dataset?.c === 'sale' && C) { C = { id: C.id, sale: 1 }; pon(C); aviso = ''; window.pintaClase(); envia(); } });
  addEventListener('online', envia);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { clearTimeout(reloj); envia(); } });
  if (HOJA) {
    if (inv) { url.searchParams.delete('clase'); history.replaceState(null, '', url); if (!C) window.MATE.ir('prog'); }
    window.pintaClase(); document.getElementById('clase')?.scrollIntoView({ block: 'center' }); envia();
  }
}
