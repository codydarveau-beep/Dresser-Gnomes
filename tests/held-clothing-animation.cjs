const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const index = fs.readFileSync(path.join(root, 'app/src/main/assets/game/index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'app/src/main/assets/game/overhaul.css'), 'utf8');
if (/\.gnome-offer \.held-clothing\s*\{[^}]*animation\s*:\s*sock-wiggle/i.test(index)) throw new Error('Legacy sock-wiggle remains active');
if (/\.gnome-offer \.behaviour-5 \.held-clothing\s*\{[^}]*animation\s*:\s*sock-wave/i.test(css)) throw new Error('Legacy sock-wave remains active');
if (!/\.gnome-offer \.held-clothing\s*\{animation:none!important;transform:none!important\}/.test(css)) throw new Error('Held clothing is not explicitly anchored');
console.log('Held clothing stays anchored; legacy swing animations are disabled.');
