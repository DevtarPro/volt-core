const Volt = require('./index');

async function bench(iterations = 1000) {
  await Volt.initPool(); // auto-detect cores
  const task = {
    operation: 'reduce_sum',
    data: Array.from({ length: 100000 }, () => Math.random())
  };
  const start = Date.now();
  for (let i = 0; i < iterations; i++) {
    await Volt.compute(task);
  }
  const ms = Date.now() - start;
  console.log(`iterations=${iterations} time_ms=${ms} ops_s=${(iterations / ms * 1000).toFixed(2)}`);
}

bench(200).catch(err => { console.error(err); process.exit(1); });
