/**
 * Mate1, modo clase. Va dentro de una hoja de cálculo de Google del profesor.
 * Recibe el avance de los alumnos que aceptaron compartirlo y lo anota: una fila por alumno.
 * Nadie puede leer la hoja desde la app: solo quien tenga acceso a ella en Google.
 *
 * @OnlyCurrentDoc
 */

// 1. Cambia este código. Es el que les darás a tus alumnos. Puedes poner varios: ['GRUPO-A7K', 'GRUPO-B9M']
const CODIGOS = ['CAMBIA-ESTE-CODIGO'];

const TEMAS = ['Definición', 'Reglas', 'Trigonométricas', 'Cadena', 'Exp y log', 'Inversas', 'Implícita', 'Tangente', 'Orden superior', 'Razones', 'Teoremas', 'Extremos'];
const COLUMNAS = ['Nombre', 'Código', 'Última actividad', 'Avance total'].concat(TEMAS, ['Aciertos', 'Respuestas', 'Dónde falla más', 'ID']);
const HOJA = 'Avance', MAX_ALUMNOS = 500;

/** 2. Ejecuta esta función una vez para crear la tabla y dar el permiso. */
function preparar() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  let h = libro.getSheetByName(HOJA);
  if (h) return h;
  h = libro.insertSheet(HOJA, 0);
  h.getRange(1, 1, 1, COLUMNAS.length).setValues([COLUMNAS]).setFontWeight('bold').setBackground('#7a1230').setFontColor('#ffffff').setWrap(true);
  h.setFrozenRows(1); h.setFrozenColumns(1);
  h.setColumnWidth(1, 200); h.setColumnWidth(COLUMNAS.length - 1, 360);
  h.hideColumns(COLUMNAS.length);
  h.getRange(2, 3, MAX_ALUMNOS, 1).setNumberFormat('dd/mm/yyyy hh:mm');
  const pct = h.getRange(2, 4, MAX_ALUMNOS, TEMAS.length + 2);
  pct.setNumberFormat('0%').setHorizontalAlignment('center');
  h.setConditionalFormatRules([
    SpreadsheetApp.newConditionalFormatRule().whenNumberGreaterThanOrEqualTo(0.8).setBackground('#c9efdc').setRanges([pct]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenNumberBetween(0.5, 0.7999).setBackground('#fff0b3').setRanges([pct]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenNumberBetween(0.0001, 0.4999).setBackground('#ffd9cc').setRanges([pct]).build()
  ]);
  return h;
}

function doPost(e) {
  const candado = LockService.getScriptLock();
  try {
    const texto = e && e.postData && e.postData.contents || '';
    if (!texto || texto.length > 5000) return responde('datos');
    const d = JSON.parse(texto), id = String(d.id || '');
    if (!/^[a-z0-9-]{16,40}$/.test(id)) return responde('datos');
    candado.waitLock(20000);
    const h = preparar(), n = h.getLastRow(), ids = n > 1 ? h.getRange(2, COLUMNAS.length, n - 1, 1).getValues().map(f => String(f[0])) : [], i = ids.indexOf(id);
    if (d.accion === 'borrar') { if (i >= 0) h.deleteRow(i + 2); return responde('ok'); }

    const codigo = String(d.codigo || '').trim().toUpperCase(), nombre = limpia(d.nombre, 60);
    if (codigo === 'CAMBIA-ESTE-CODIGO' || CODIGOS.map(c => c.trim().toUpperCase()).indexOf(codigo) < 0) return responde('codigo');
    if (nombre.length < 2 || d.acepta !== true) return responde('datos');
    if (i < 0 && ids.length >= MAX_ALUMNOS) return responde('lleno');
    const temas = TEMAS.map((_, k) => parte(d.temas && d.temas[k]));
    const fila = [nombre, codigo, new Date(), parte(d.total)].concat(temas, [d.respuestas ? parte(d.aciertos) : '', Math.max(0, Math.min(1e6, Math.round(Number(d.respuestas) || 0))), limpia(d.fallas, 300), id]);
    h.getRange(i < 0 ? n + 1 : i + 2, 1, 1, fila.length).setValues([fila]);
    return responde('ok');
  } catch (err) {
    return responde('error');
  } finally {
    candado.releaseLock();
  }
}

/** Para comprobar en el navegador que quedó publicada. No muestra datos de nadie. */
function doGet() { return ContentService.createTextOutput('Mate1: la hoja de clase está lista para recibir avances.'); }

const responde = r => ContentService.createTextOutput(JSON.stringify({ r: r })).setMimeType(ContentService.MimeType.JSON);
const parte = v => Math.max(0, Math.min(100, Math.round(Number(v) || 0))) / 100;
/* recorta y evita que un texto se tome como fórmula de la hoja */
const limpia = (v, n) => { const t = String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n); return /^[=+\-@]/.test(t) ? "'" + t : t; };
