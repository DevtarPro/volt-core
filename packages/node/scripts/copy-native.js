const fs = require('fs');
const path = require('path');

const target = path.resolve(__dirname, '..', '..', '..', 'target', 'release');
const dest = path.resolve(__dirname, '..', 'build', 'Release');
if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });

// choose platform-specific artifact
const candidates = [
  path.join(target, 'libvolt_core_node.so'),
  path.join(target, 'volt_core_node.dll'),
  path.join(target, 'libvolt_core_node.dylib'),
  path.join(target, 'volt_core_node.dll')
];

let found = null;
for (const c of candidates) {
  if (fs.existsSync(c)) { found = c; break; }
}
if (!found) {
  console.error('Native build artifact not found in target/release');
  process.exit(1);
}
const destName = path.join(dest, 'volt_core_node.node');
fs.copyFileSync(found, destName);
console.log('Copied native addon to', destName);
