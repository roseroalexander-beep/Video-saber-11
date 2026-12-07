// Clases AlexRMate · Reto N.° 10 (pptxgenjs, mazo estructurado, Arial)
const pptxgen = require('pptxgenjs');
const fs = require('fs');
const path = require('path');
const SK = process.argv[2];
const { applyTheme } = require(path.join(SK, 'scripts/apply_theme.js'));
const B = path.resolve(__dirname, '..', 'build');
const OUT = path.resolve(__dirname, '..', 'salida');
const DATA = JSON.parse(fs.readFileSync(path.join(B, 'clase.json'), 'utf8'));

const THEME = { name: 'AlexRMate', headFontFace: 'Arial', bodyFontFace: 'Arial',
  colors: { dk1: '23323F', lt1: 'FFFFFF', dk2: '0E7C86', lt2: 'F3F6F7', accent1: 'C8102E', accent2: '0E7C86',
            accent3: 'B97F0A', accent4: '7B5EA7', accent5: '3A6EA5', accent6: '2E8B57', hlink: '0E7C86', folHlink: '7B5EA7' } };
const ACC = { 'C8102E': 'accent1', '0E7C86': 'accent2', 'E0A526': 'accent3', '7B5EA7': 'accent4', 'B97F0A': 'accent3' };
const TINT = { 'C8102E': 'FBE7EA', '0E7C86': 'E3F3F3', 'E0A526': 'FBF1D9', '7B5EA7': 'EFEAF6', 'B97F0A': 'FBF1D9' };
const pad = n => String(n).padStart(2, '0');

async function build(reto) {
  const D = DATA;
  const pres = new pptxgen();
  pres.layout = 'LAYOUT_WIDE';            // 13,33 × 7,5 in
  pres.theme = { headFontFace: 'Arial', bodyFontFace: 'Arial' };
  pres.title = `Clase Reto AlexRMate N.° ${pad(reto)}`;
  pres.author = 'AlexRMate';
  const C = pres.SchemeColor;
  const foot = `AlexRMate · Reto N.° ${pad(reto)} · Saber 11 Matemáticas · Material independiente, no afiliado al Icfes`;

  pres.defineSlideMaster({ title: 'PORTADA', background: { color: C.text1 },
    objects: [{ placeholder: { options: { name: 'title', type: 'title', x: 0.6, y: 2.75, w: 6.6, h: 2.1, fontSize: 40, align: 'left', bold: true, color: C.background1, valign: 'top' }, text: '' } }] });
  pres.defineSlideMaster({ title: 'DIVISOR', background: { color: C.text1 },
    objects: [{ placeholder: { options: { name: 'title', type: 'title', x: 0.6, y: 1.55, w: 6.5, h: 1.9, fontSize: 44, align: 'left', bold: true, color: C.background1, valign: 'top' }, text: '' } }] });
  pres.defineSlideMaster({ title: 'CONTENIDO', background: { color: C.background1 },
    objects: [
      { placeholder: { options: { name: 'title', type: 'title', x: 0.6, y: 0.35, w: 12.1, h: 0.85, fontSize: 40, align: 'left', bold: true, color: C.text1, valign: 'middle' }, text: '' } },
      { text: { text: foot, options: { x: 0.6, y: 7.02, w: 10.5, h: 0.32, fontSize: 11, color: '6B7882' } } } ],
    slideNumber: { x: 12.2, y: 7.02, w: 0.6, h: 0.32, fontSize: 11, color: '6B7882', align: 'right' } });

  const rich = (t, o = {}) => { const L = []; String(t).split('\n').forEach((ln, i, A) => { const ps = ln.split(/(\^\{[^}]*\}|_\{[^}]*\})/).filter(x => x !== ''); ps.forEach((x, k) => { const op = Object.assign({}, o); if (x.startsWith('^{')) { op.superscript = true; x = x.slice(2, -1); } else if (x.startsWith('_{')) { op.subscript = true; x = x.slice(2, -1); } if (k === ps.length - 1 && i < A.length - 1) op.breakLine = true; L.push({ text: x, options: op }); }); }); return L; };
  const plano = t => String(t).replace(/\^\{([^}]*)\}/g, '^($1)').replace(/_\{([^}]*)\}/g, '$1');
  const tb = (s, t, o) => s.addText(typeof t === 'string' ? rich(t) : t, Object.assign({ isTextBox: true, margin: 0.08, fontFace: 'Arial', color: C.text1, valign: 'top' }, o));
  const card = (s, x, y, w, h, fill, name) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.12, fill: { color: fill }, line: { color: 'D5DEE3', width: 1 },
    shadow: { type: 'outer', color: '23323F', opacity: 0.14, blur: 6, offset: 2, angle: 90 }, objectName: name });
  const circleNum = (s, x, y, d, txt, color, name) => {
    s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color }, line: { color }, objectName: name });
    s.addText(txt, { isTextBox: true, x, y, w: d, h: d, align: 'center', valign: 'middle', fontSize: Math.round(d * 30), bold: true, color: C.background1, margin: 0 });
  };


  const img = (n, m) => path.join(B, 'jpg', `e${pad(n)}${m}.jpg`), IT = n => D.items.find(i => i.n === n);
  pres.addSection({ title: 'Inicio' });
  let s = pres.addSlide({ masterName: 'PORTADA', sectionTitle: 'Inicio' });
  s.background = { color: 'FBF4E8' };
  s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: 0.5, w: 4.2, h: 0.95, fill: { color: C.text1 }, objectName: 'Tira Saber 11' });
  tb(s, 'SABER 11', { x: 0.6, y: 0.5, w: 4.2, h: 0.95, fontSize: 42, bold: true, color: C.background1, align: 'center', valign: 'middle' });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: 1.6, w: 4.2, h: 0.7, fill: { color: C.accent2 }, objectName: 'Tira Matemáticas' });
  tb(s, 'MATEMÁTICAS', { x: 0.6, y: 1.6, w: 4.2, h: 0.7, fontSize: 28, bold: true, color: C.background1, align: 'center', valign: 'middle' });
  s.addText([{ text: `Clase · Reto N.° ${pad(reto)}`, options: { color: '23323F', breakLine: true } }, { text: D.titulo, options: { color: 'C8102E' } }], { placeholder: 'title' });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: 5.1, w: 6.5, h: 0.85, fill: { color: 'E0A526' }, objectName: 'Tira gancho' });
  tb(s, D.gancho, { x: 0.7, y: 5.1, w: 6.3, h: 0.85, fontSize: 21, bold: true, valign: 'middle' });
  tb(s, 'Material independiente de AlexRMate, no afiliado al Icfes', { x: 0.6, y: 6.2, w: 6.6, h: 0.45, fontSize: 18, color: '55626D' });
  s.addImage({ path: img(8, 'a'), x: 7.6, y: 1.2, w: 5.3, h: 2.12, altText: 'Final de baloncesto con Laura y Sofía' }); s.addImage({ path: img(4, 'a'), x: 7.6, y: 3.6, w: 5.3, h: 2.12, altText: 'Teatro de sombras en Java' });
  s.addNotes(`Bienvenida. Hoy trabajamos diez preguntas en las que la primera impresión engaña. Pregunte: ¿puede alguien ser mejor en cada parte y peor en el total? Deje la respuesta abierta hasta la pregunta 8.`);
  s = pres.addSlide({ masterName: 'CONTENIDO', sectionTitle: 'Inicio' }); s.addText('Ruta de la clase', { placeholder: 'title' });
  D.bloques.forEach((b, i) => { const x = 0.6 + i * 3.1; card(s, x, 1.45, 2.85, 5.35, TINT[b.color], `Ruta bloque ${i + 1}`); circleNum(s, x + 0.22, 1.65, 0.7, String(i + 1), b.color, `Número bloque ${i + 1}`);
    tb(s, b.titulo, { x: x + 0.12, y: 2.45, w: 2.62, h: 1.3, fontSize: 23, bold: true }); tb(s, b.temas.map((t, k) => ({ text: `P${pad(t.p)} · ${IT(t.p).nombre}`, options: { breakLine: k < b.temas.length - 1 } })), { x: x + 0.12, y: 3.8, w: 2.62, h: 2.9, fontSize: 19, paraSpaceAfter: 8 }); });
  s.addNotes('Cada tema tiene tres diapositivas: concepto y definición, un ejemplo nuevo resuelto y la pregunta del reto. Cada bloque cierra con errores frecuentes, práctica guiada y tres ideas. Si el tiempo es corto, cada bloque funciona como una clase independiente.');
  for (const [bi, b] of D.bloques.entries()) {
    const sec = `Bloque ${bi + 1}: ${b.titulo}`; pres.addSection({ title: sec }); const colr = b.color, its = b.temas.map(t => IT(t.p));
    const nueva = t => { const q = pres.addSlide({ masterName: 'CONTENIDO', sectionTitle: sec }); q.addText(t, { placeholder: 'title' }); return q; };
    s = pres.addSlide({ masterName: 'DIVISOR', sectionTitle: sec }); s.background = { color: b.color };
    tb(s, `BLOQUE ${bi + 1}`, { x: 0.6, y: 0.8, w: 5, h: 0.6, fontSize: 26, bold: true, color: C.background1 }); s.addText(b.titulo, { placeholder: 'title' });
    tb(s, its.map((it, k) => ({ text: it.tema, options: { breakLine: k < its.length - 1 } })), { x: 0.6, y: 3.6, w: 6.4, h: 3, fontSize: 26, color: C.background1, paraSpaceAfter: 12 });
    its.slice(0, 2).forEach((it, k) => s.addImage({ path: img(it.n, 'a'), x: 7.4, y: 1.3 + k * 2.45, w: 5.4, h: 2.16, altText: `Ilustración: ${it.nombre}` }));
    s.addNotes(`Bloque ${bi + 1}: ${b.titulo}. Temas: ${its.map(i => i.tema).join('; ')}. Pregunte qué recuerdan de cada uno antes de empezar.`);
    for (const t of b.temas) { const it = IT(t.p);
      s = nueva(it.tema.length > 40 ? it.tema.split(':')[0] : it.tema);
      tb(s, t.concepto, { x: 0.6, y: 1.4, w: 6, h: 5.4, fontSize: 28 }); card(s, 6.85, 1.45, 5.9, 5.3, TINT[b.color], 'Tarjeta definición'); tb(s, 'DEFINICIÓN', { x: 7.1, y: 1.65, w: 5.4, h: 0.5, fontSize: 22, bold: true, color: colr });
      tb(s, rich(t.definicion), { x: 7.1, y: 2.15, w: 5.5, h: 2.35, fontSize: 28, bold: true, paraSpaceAfter: 7 });
      s.addImage({ path: img(it.n, 'a'), x: 7.3, y: 4.62, w: 5.0, h: 2.0, altText: `Ilustración: ${it.nombre}` });
      s.addNotes(`Concepto: ${t.concepto}\nDefinición: ${plano(t.definicion).replace(/\n/g, ' · ')}\nPregunta para el grupo: ¿en qué situación real han visto esto? Pida dos ejemplos.`);
      const [eq, es, ch] = t.ej; s = nueva('Ejemplo nuevo, paso a paso'); card(s, 0.6, 1.35, 12.1, 1.5, TINT[b.color], 'Enunciado del ejemplo'); tb(s, eq, { x: 0.8, y: 1.4, w: 11.7, h: 1.4, fontSize: 25, valign: 'middle' });
      es.forEach((x, k) => { const y = 3.02 + k * 1.02; circleNum(s, 0.7, y + 0.12, 0.66, String(k + 1), colr, `Paso ${k + 1}`); tb(s, x, { x: 1.6, y, w: 11, h: 0.9, fontSize: 29, bold: k === 2, valign: 'middle' }); });
      tb(s, 'Comprobación: ' + ch, { x: 0.6, y: 6.18, w: 12.1, h: 0.65, fontSize: 23, bold: true, color: '1F6E43', valign: 'middle' });
      s.addNotes(`Resuelva en el tablero antes de mostrar los pasos.\n${es.map((x, k) => `Paso ${k + 1}: ${plano(x)}`).join('\n')}\nComprobación: ${plano(ch)}\nPregunta: ¿qué dato del enunciado se usó en cada paso?`);
      s = nueva(`Así apareció en el reto · P${pad(it.n)}`); const g = path.join(B, 'graf', `s${pad(it.n)}.png`), dm = require('child_process').execSync(`python3 -c "from PIL import Image;im=Image.open('${g}');print(im.width,im.height)"`).toString().trim().split(' ').map(Number); let h = 5.35, w = h * dm[0] / dm[1];
      s.addImage({ path: g, x: 0.5, y: 1.4, w, h, altText: `Representación resuelta de la pregunta ${it.n}` }); const X = 6.95, WW = 5.8;
      tb(s, it.nombre.toUpperCase(), { x: X, y: 1.35, w: WW, h: 0.45, fontSize: 20, bold: true, color: colr }); tb(s, it.pregunta, { x: X, y: 1.8, w: WW, h: 1.55, fontSize: 22, valign: 'middle' });
      const an = `${it.correcta}. ${it.opciones['ABCD'.indexOf(it.correcta)]}`; card(s, X, 3.42, WW, 1.55, 'E3F3F3', 'Respuesta'); tb(s, an, { x: X + 0.1, y: 3.46, w: WW - 0.2, h: 1.47, fontSize: an.length < 20 ? 40 : 23, bold: true, color: '0A5A61', valign: 'middle', align: an.length < 20 ? 'center' : 'left' });
      tb(s, it.idea, { x: X, y: 5.05, w: WW, h: 1.25, fontSize: 23, bold: true, valign: 'middle', color: C.accent1 }); tb(s, `${it.competencia} · Evidencia ${it.evid}`, { x: X, y: 6.35, w: WW, h: 0.42, fontSize: 18, color: '55626D' });
      s.addNotes(`Pregunta ${it.n}: «${it.nombre}».\n${plano(it.contexto)}\n${it.pregunta}\nOpciones: ${it.opciones.map((o, k) => 'ABCD'[k] + '. ' + o).join('  ')}\nRespuesta: ${an}\nPasos:\n${it.pasos.map((p, k) => `${k + 1}. ${plano(p[0])} ${plano(p[1])}`).join('\n')}\nEl giro: ${plano(it.giro)}\nPor qué fallan las otras: ${Object.entries(it.distractores).map(([L, d]) => `${L} (${d[0]}): ${d[1]}`).join(' ')}\nPregunta para el grupo: ¿quién eligió otra opción y qué pensó?`); }
    s = nueva('Errores frecuentes'); b.errores.forEach(([e, ex], k) => { const y = 1.45 + k * 1.8; card(s, 0.6, y, 12.1, 1.6, 'FFFFFF', `Error ${k + 1}`); s.addShape(pres.shapes.OVAL, { x: 0.85, y: y + 0.35, w: 0.9, h: 0.9, fill: { color: C.accent1 }, line: { color: C.accent1 }, objectName: `Ícono error ${k + 1}` }); tb(s, 'X', { x: 0.85, y: y + 0.35, w: 0.9, h: 0.9, fontSize: 34, bold: true, color: C.background1, align: 'center', valign: 'middle', margin: 0 }); tb(s, e, { x: 2, y: y + 0.12, w: 10.5, h: 0.7, fontSize: 30, bold: true, valign: 'middle' }); tb(s, ex, { x: 2, y: y + 0.8, w: 10.5, h: 0.68, fontSize: 25, color: '55626D', valign: 'middle' }); });
    s.addNotes(`Errores del bloque:\n${b.errores.map(x => x.join('. ')).join('\n')}\nPida que expliquen por qué cada error parece razonable.`);
    s = nueva('Práctica guiada'); b.practica.forEach(([q], k) => { const y = 1.4 + k * 1.84; card(s, 0.6, y, 12.1, 1.7, k === 2 ? TINT[b.color] : 'FFFFFF', `Ejercicio ${k + 1}`); circleNum(s, 0.85, y + 0.43, 0.84, String(k + 1), colr, `Número ejercicio ${k + 1}`); tb(s, q, { x: 1.95, y: y + 0.06, w: 10.6, h: 1.58, fontSize: 26, valign: 'middle' }); });
    s.addNotes(`Trabajo en parejas, 5 minutos por ejercicio. Respuestas:\n${b.practica.map((x, k) => `${k + 1}. ${x[1]}`).join('\n')}\nEl ejercicio 3 es de contraste: discuta qué cambia entre los dos casos.`);
    s = nueva('Tres ideas para llevarse'); b.ideas.forEach((t, k) => { const x = 0.6 + k * 4.13; card(s, x, 1.6, 3.85, 4.9, TINT[b.color], `Idea ${k + 1}`); circleNum(s, x + 1.38, 2, 1.1, String(k + 1), colr, `Número idea ${k + 1}`); tb(s, t, { x: x + 0.2, y: 3.4, w: 3.45, h: 2.9, fontSize: 30, bold: true, align: 'center' }); });
    s.addNotes(`Cierre del bloque. Pida a tres estudiantes que digan una idea con sus palabras: ${b.ideas.join(' · ')}.`);
  }
  // cierre
  pres.addSection({ title: 'Cierre' });
  s = pres.addSlide({ masterName: 'CONTENIDO', sectionTitle: 'Cierre' });
  s.addText('Cierre y tarea', { placeholder: 'title' });
  card(s, 0.6, 1.5, 6.9, 5.2, 'FFFFFF', 'Tarea');
  tb(s, 'TAREA', { x: 0.9, y: 1.7, w: 6.3, h: 0.5, fontSize: 22, bold: true, color: C.accent1 });
  const tarea = ['Rehaz las dos preguntas del reto que fallaste', 'Escribe el error que lleva a cada opción incorrecta', 'Inventa una pregunta parecida con otro contexto y resuélvela'];
  tarea.forEach((t, k) => { circleNum(s, 0.9, 2.45 + k * 1.35, 0.7, String(k + 1), C.accent1, `Tarea ${k + 1}`); tb(s, t, { x: 1.8, y: 2.35 + k * 1.35, w: 5.5, h: 1.1, fontSize: 28, valign: 'middle' }); });
  card(s, 7.8, 1.5, 4.9, 5.2, 'E3F3F3', 'Sigue aprendiendo');
  tb(s, 'SIGUE APRENDIENDO', { x: 8.05, y: 1.7, w: 4.4, h: 0.5, fontSize: 22, bold: true, color: C.accent2 });
  tb(s, 'Cada pregunta de la Explicación trae códigos QR a los videos del tema en YouTube, TikTok y Facebook de @alexrmate.\n\nComenta qué tema quieres ver resuelto y guarda la lista de reproducción Saber 11.', { x: 8.05, y: 2.3, w: 4.4, h: 4.2, fontSize: 24 });
  s.addNotes('Asigne la tarea. Recuerde que la Explicación del reto trae el paso a paso y los QR de cada tema. Invite a comentar en los videos qué tema quieren ver resuelto.');

  const file = path.join(OUT, `Clase-Reto-AlexRMate-${pad(reto)}.pptx`);
  await pres.writeFile({ fileName: file });
  await applyTheme(file, THEME);
  console.log('ok', file);
}
(async () => { for (const r of ['10']) await build(r); })();
