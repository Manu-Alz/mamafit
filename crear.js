// Crea index.html (público) y privado/activar.html (solo tuyo). Las claves se generan una sola vez.
const fs = require('fs');
const { generateKeyPairSync } = require('crypto');
process.chdir(__dirname);
fs.mkdirSync('privado', { recursive: true });
if (!fs.existsSync('privado/claves.json')) {
  const { publicKey, privateKey } = generateKeyPairSync('ec', { namedCurve: 'P-256' });
  fs.writeFileSync('privado/claves.json', JSON.stringify({ publica: publicKey.export({ format: 'jwk' }), privada: privateKey.export({ format: 'jwk' }) }));
}
const { publica, privada } = JSON.parse(fs.readFileSync('privado/claves.json', 'utf8'));
fs.writeFileSync('index.html', fs.readFileSync('plantilla.html', 'utf8').replace('__PUBLICA__', () => JSON.stringify(publica)));
fs.writeFileSync('.gitignore', 'privado/\n');
fs.writeFileSync('privado/activar.html', `<!DOCTYPE html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Activador (privado)</title>
<body style="font:17px system-ui;max-width:600px;margin:30px auto;padding:0 16px">
<h2>Activador</h2><p>Usalo solo después de cobrar. No compartas este archivo.</p>
<p><input id="w" style="width:100%;padding:8px" placeholder="Dirección de la web" value="https://manu-alz.github.io/mamafit/"></p>
<p><input id="c" style="width:100%;padding:8px" placeholder="Código de la clienta, ej: K7QX2-10120"></p>
<button id="b" style="padding:10px 18px">Crear enlace</button><p id="o" style="word-break:break-all"></p>
<script>
b.onclick = async () => {
  const code = (c.value.toUpperCase().match(/[A-Z0-9]{5}-[0-2][0-2][01][0-3][01]/) || [])[0];
  if (!code) return o.textContent = 'Ese código no es válido.';
  const key = await crypto.subtle.importKey('jwk', ${JSON.stringify(privada)}, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const sig = new Uint8Array(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, new TextEncoder().encode(code)));
  const link = w.value + '#clave=' + code + '.' + btoa(String.fromCharCode(...sig)).replace(/\\+/g, '-').replace(/\\//g, '_').replace(/=/g, '');
  o.textContent = link; navigator.clipboard?.writeText(link);
};
</script></body></html>`);
console.log('listo');
