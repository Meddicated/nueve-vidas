// Copia el juego a www/ y usa Three.js local (para que funcione sin internet).
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), www = path.join(root, 'www');
fs.mkdirSync(www, { recursive: true });
fs.copyFileSync(path.join(root, 'node_modules/three/build/three.min.js'), path.join(www, 'three.min.js'));
let html = fs.readFileSync(path.join(root, 'src/index.html'), 'utf8');
const cdn = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
if (!html.includes(cdn)) throw new Error('No se encontró la etiqueta de Three.js en src/index.html');
fs.writeFileSync(path.join(www, 'index.html'), html.replace(cdn, 'three.min.js'));
console.log('www/ listo');
