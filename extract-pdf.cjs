const fs = require('fs');
const path = 'C:\\Users\\damia\\Documents\\CLIENTES\\plantilla-clinica-base - Copy\\pdfinformation\\Smile_Up_Dossier_Maestro_2026.pdf';
const b = fs.readFileSync(path);
let t = '';
for (let i = 0; i < b.length; i++) {
  if (b[i] > 31 && b[i] < 127) {
    t += String.fromCharCode(b[i]);
  } else if (b[i] === 10 || b[i] === 13) {
    t += '\n';
  } else {
    t += ' ';
  }
}
const lines = t.split('\n').filter(l => l.trim().length > 8);
console.log(lines.slice(0, 300).join('\n'));
