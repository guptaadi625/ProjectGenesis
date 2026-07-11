// Copies the game from ../../game into ./www before running or packaging.
const fs = require('fs');
const path = require('path');
const src = path.join(__dirname, '..', '..', 'game');
const dst = path.join(__dirname, 'www');
fs.rmSync(dst, { recursive: true, force: true });
fs.cpSync(src, dst, { recursive: true });
console.log('Synced game ->', dst);
