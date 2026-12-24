// MamaFit: cobra con Mercado Pago y manda la rutina por mail. Se pega en script.google.com con la cuenta de MamaFit.
// La clave secreta NO va acá: Configuración del proyecto > Propiedades del script > MP_ACCESS_TOKEN.
const MONTO = 360; // pesos uruguayos por mes de plan. El precio que manda es este.
const WEB = 'https://manu-alz.github.io/mamafit/';

const responder = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
const props = () => PropertiesService.getScriptProperties();

// La web consulta si una clave corresponde a un pago real.
function doGet(e) {
  const mes = props().getProperty('k:' + e.parameter.k);
  return responder({ ok: mes !== null, mes: Number(mes) });
}

function doPost(e) {
  const d = JSON.parse(e.postData.contents), f = d.pago;
  const r = UrlFetchApp.fetch('https://api.mercadopago.com/v1/payments', {
    method: 'post', contentType: 'application/json', muteHttpExceptions: true,
    headers: { Authorization: 'Bearer ' + props().getProperty('MP_ACCESS_TOKEN'), 'X-Idempotency-Key': d.id },
    payload: JSON.stringify({ transaction_amount: MONTO, token: f.token, installments: 1, payment_method_id: f.payment_method_id,
      issuer_id: f.issuer_id, payer: f.payer, description: 'MamaFit Premium, mes ' + (d.mes + 1) })
  });
  const pago = JSON.parse(r.getContentText());
  if (pago.status !== 'approved') return responder({ ok: false, estado: pago.status === 'in_process' ? 'revision' : 'rechazado' });

  const clave = Utilities.getUuid();
  props().setProperty('k:' + clave, String(d.mes));
  let enviado = true;
  try {
    const enlace = (String(d.enlace).indexOf(WEB) === 0 ? d.enlace : WEB + '#') + '&k=' + clave;
    const nombre = String(d.nombre).replace(/[<>&"]/g, '').slice(0, 30);
    MailApp.sendEmail({
      to: f.payer.email, bcc: Session.getEffectiveUser().getEmail(), name: 'MamaFit',
      subject: 'Tu plan MamaFit, mes ' + (d.mes + 1),
      htmlBody: '<div style="font-family:Arial,sans-serif;max-width:480px;color:#1a1419"><h2 style="color:#b02a60">¡Gracias, ' + nombre + '!</h2>' +
        '<p>Te adjuntamos tus 4 semanas en PDF.</p><p><a href="' + enlace + '" style="background:#b02a60;color:#fff;padding:12px 18px;border-radius:10px;text-decoration:none">Abrir mi rutina</a></p>' +
        '<p style="font-size:12px;color:#655c63">Guardá este mail: el botón abre tu plan en cualquier teléfono. Si algo duele, frená.</p></div>',
      attachments: [Utilities.newBlob(Utilities.base64Decode(d.pdf), 'application/pdf', 'MamaFit-mes-' + (d.mes + 1) + '.pdf')]
    });
  } catch (err) { enviado = false; console.error(err); }
  return responder({ ok: true, clave: clave, enviado: enviado });
}
