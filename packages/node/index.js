const path = require('path');
const fs = require('fs');

function tryLoad() {
  const candidates = [
    path.join(__dirname, 'build', 'Release', 'volt_core_node.node'),
    path.join(__dirname, '..', '..', 'target', 'release', 'libvolt_core_node.so'), // linux
    path.join(__dirname, '..', '..', 'target', 'release', 'volt_core_node.dll')   // windows
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) {
      return require(p);
    }
  }
  throw new Error('Native addon not found. Run `npm run build-native` from packages/node.');
}

const native = tryLoad();

module.exports = {
  initPool: (cores) => native.initPool(cores || null),
  info: async () => {
    const json = native.infoJson();
    return JSON.parse(json);
  },
  getNumberOfCores: () => {
    return native.getNumberOfCores();
  },
  getDeviceInfo: () => {
    const json = native.getDeviceInfo();
    return JSON.parse(json);
  },
  compareFaces: (referenceArray, capturedArray, name) => {
    // referenceArray and capturedArray are expected to be number[]
    const json = native.compareFacesJson(referenceArray, capturedArray, name || null);
    return JSON.parse(json);
  },
  compute: async (task) => {
    const jsonIn = typeof task === 'string' ? task : JSON.stringify(task);
    const jsonOut = native.computeJson(jsonIn);
    return JSON.parse(jsonOut);
  },
  computeBatch: async (tasks) => {
    const jsonIn = typeof tasks === 'string' ? tasks : JSON.stringify(tasks);
    const jsonOut = native.computeBatchJson(jsonIn);
    return JSON.parse(jsonOut);
  }
};
