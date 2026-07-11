// Copies the game from ../../prototype into ./www before running or packaging.
const fs = require('fs');
const path = require('path');
const src = path.join(__dirname, '..', '..', 'prototype');
const dst = path.join(__dirname, 'www');
fs.rmSync(dst, { recursive: true, force: true });
fs.cpSync(src, dst, { recursive: true });
console.log('Synced prototype ->', dst);
