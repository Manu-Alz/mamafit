// Crea index.html (público) y privado/panel.html (solo tuyo). Las claves se generan una sola vez.
const fs = require('fs');
const { generateKeyPairSync } = require('crypto');
process.chdir(__dirname);
fs.mkdirSync('privado', { recursive: true });
if (!fs.existsSync('privado/claves.json')) {
  const { publicKey, privateKey } = generateKeyPairSync('ec', { namedCurve: 'P-256' });
  fs.writeFileSync('privado/claves.json', JSON.stringify({ publica: publicKey.export({ format: 'jwk' }), privada: privateKey.export({ format: 'jwk' }) }));
}
const { publica, privada } = JSON.parse(fs.readFileSync('privado/claves.json', 'utf8'));
const img = f => 'data:image/jpeg;base64,' + fs.readFileSync('img/' + f).toString('base64');
const plantilla = fs.readFileSync('plantilla.html', 'utf8').replace('//__EXTRAS__', () => fs.readFileSync('extras.js', 'utf8'));
fs.writeFileSync('index.html', plantilla.replace('__PUBLICA__', () => JSON.stringify(publica))
  .replace(/__LOGO__/g, () => img('logo.jpg')).replace('__FOTO__', () => img('mama.jpg')));
const datos = plantilla.split('// INICIO DATOS')[1].split('// FIN DATOS')[0];
fs.writeFileSync('privado/panel.html', fs.readFileSync('panel.html', 'utf8').replace('__DATOS__', () => datos).replace('__PRIVADA__', () => JSON.stringify(privada)));
fs.writeFileSync('.gitignore', 'privado/\n');
console.log('listo');
