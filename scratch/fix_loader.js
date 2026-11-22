const fs = require('fs');
const path = 'node_modules/next/dist/compiled/@next/font/dist/google/loader.js';
let content = fs.readFileSync(path, 'utf8');
const target = 'const ext = /\\.(woff|woff2|eot|ttf|otf)$/.exec(googleFontFileUrl)[1];';
const replacement = 'const ext = (/\\.(woff|woff2|eot|ttf|otf)($|\\?)/.exec(googleFontFileUrl) || [null, "woff2"])[1];';
if (content.includes(target)) {
  content = content.replace(target, replacement);
  fs.writeFileSync(path, content, 'utf8');
  console.log('Successfully patched loader.js');
} else {
  console.log('Target not found in loader.js');
}
