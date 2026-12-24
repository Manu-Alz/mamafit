// MamaFit: cobra con Mercado Pago y manda la rutina por mail. Se pega en script.google.com con la cuenta de MamaFit.
// La clave secreta NO va acá: Configuración del proyecto > Propiedades del script > MP_ACCESS_TOKEN.
const MONTO = 360; // pesos uruguayos por mes de plan. El precio que manda es este.
const WEB = 'https://manu-alz.github.io/mamafit/';

const responder = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
const props = () => PropertiesService.getScriptProperties();

const limpio = n => String(n).replace(/[<>&"]/g, '').slice(0, 30);
const carta = (titulo, parrafos) => '<div style="font-family:Arial,sans-serif;max-width:480px;color:#1a1419"><h2 style="color:#b02a60">' + titulo + '</h2>' +
  parrafos.map(p => '<p>' + p + '</p>').join('') + '<p style="font-size:12px;color:#655c63">MamaFit no reemplaza a un médico. Si algo duele, frená.</p></div>';

const porInstagram = codigo => 'Si preferís Instagram, mandá el código <b>' + codigo + '</b> a @equipomamafit.';

// Seguimiento: a los 12 y a los 25 días de la compra. Ejecutá activarSeguimiento() una sola vez.
const SEGUIMIENTO = [
  { dia: 12, asunto: '¿Cómo venís con tu plan?', texto: ['Ya pasaron casi dos semanas. ¿Pudiste hacer las rutinas?', '<b>Respondé este mail</b> contándonos qué te costó, qué te gustó o si algo te molestó, y te ayudamos a ajustarlo.'] },
  { dia: 25, asunto: 'Se termina tu mes en MamaFit', texto: ['Estás por completar tu plan. ¿Cómo te sentís?', 'Para el mes siguiente, abrí <a href="ENLACE">tu cuenta de MamaFit</a> y contanos cómo te fue: con eso armamos tus rutinas, recetas y reto nuevos.'] }
];
function seguimiento() {
  const todo = props().getProperties();
  Object.keys(todo).filter(k => k.indexOf('s:') === 0).forEach(k => {
    const c = JSON.parse(todo[k]), paso = SEGUIMIENTO[c.enviados];
    if (!paso) return props().deleteProperty(k);
    if ((Date.now() - c.fecha) / 864e5 < paso.dia) return;
    MailApp.sendEmail({ to: c.mail, name: 'MamaFit', subject: paso.asunto,
      htmlBody: carta('Hola ' + c.nombre, paso.texto.map(x => x.replace('ENLACE', c.enlace || WEB)).concat(c.codigo ? porInstagram(c.codigo) : [], 'Si no querés recibir estos mails, respondé "no".')) });
    c.enviados++;
    props().setProperty(k, JSON.stringify(c));
  });
}
function activarSeguimiento() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'seguimiento').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('seguimiento').timeBased().everyDays(1).atHour(10).create();
}

// La web consulta si una clave corresponde a un pago real.
function doGet(e) {
  const mes = props().getProperty('k:' + e.parameter.k);
  return responder({ ok: mes !== null, mes: Number(mes) });
}

function doPost(e) {
  const d = JSON.parse(e.postData.contents), f = d.pago;
  const total = MONTO.toFixed(2);
  const r = UrlFetchApp.fetch('https://api.mercadopago.com/v1/orders', {
    method: 'post', contentType: 'application/json', muteHttpExceptions: true,
    headers: { Authorization: 'Bearer ' + props().getProperty('MP_ACCESS_TOKEN'), 'X-Idempotency-Key': d.id },
    payload: JSON.stringify({ type: 'online', processing_mode: 'automatic', total_amount: total, external_reference: d.id,
      description: 'MamaFit Premium, mes ' + (d.mes + 1), payer: { email: f.payer.email, identification: f.payer.identification },
      transactions: { payments: [{ amount: total, payment_method: { id: f.payment_method_id, type: d.tipo, token: f.token, installments: 1 } }] } })
  });
  const orden = JSON.parse(r.getContentText());
  if (orden.status !== 'processed' || orden.status_detail !== 'accredited') {
    // Motivo del rechazo, para mostrarlo en la web (no incluye claves ni datos de la tarjeta).
    const p = (orden.data || orden).transactions?.payments?.[0];
    const motivo = 'HTTP ' + r.getResponseCode() + ' · ' + (p?.status_detail || JSON.stringify(orden.errors || orden.message || orden.status_detail || '')).slice(0, 250);
    return responder({ ok: false, estado: orden.status === 'processing' ? 'revision' : 'rechazado', motivo });
  }

  const clave = Utilities.getUuid();
  props().setProperty('k:' + clave, String(d.mes));
  props().setProperty('s:' + clave, JSON.stringify({ enlace: String(d.enlace).indexOf(WEB) === 0 ? d.enlace + '&k=' + clave : WEB, mail: f.payer.email, nombre: limpio(d.nombre), codigo: /^MAMA-[A-Z0-9]{4}$/.test(d.codigo) ? d.codigo : '', fecha: Date.now(), enviados: 0 }));
  const codigo = /^MAMA-[A-Z0-9]{4}$/.test(d.codigo) ? d.codigo : '';
  if (codigo) props().setProperty('c:' + codigo, f.payer.email); // para saber quién escribe por Instagram
  let enviado = true;
  try {
    const nombre = limpio(d.nombre);
    MailApp.sendEmail({
      to: f.payer.email, bcc: Session.getEffectiveUser().getEmail(), name: 'MamaFit',
      subject: 'Tu plan MamaFit, mes ' + (d.mes + 1),
      htmlBody: carta('¡Gracias, ' + nombre + '!', ['Tu plan completo está en el <b>PDF adjunto</b>. Guardalo en tu teléfono.',
        '¿Dudas sobre un ejercicio o algo te molesta? <b>Respondé este mail</b>: contestamos dentro de las 48 horas.',
        'Te vamos a escribir un par de veces durante el mes para saber cómo vas.'].concat(codigo ? porInstagram(codigo) : [])),
      attachments: [Utilities.newBlob(Utilities.base64Decode(d.pdf), 'application/pdf', 'MamaFit-mes-' + (d.mes + 1) + '.pdf')]
    });
  } catch (err) { enviado = false; console.error(err); }
  return responder({ ok: true, clave: clave, enviado: enviado });
}
