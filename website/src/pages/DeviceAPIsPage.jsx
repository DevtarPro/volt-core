import React from 'react';
import DocLayout from '../components/DocLayout';
import CodePlayground from '../components/CodePlayground';

export default function DeviceAPIsPage() {
  const examples = [
    {
      name: 'Get Core Count',
      code: `// Get the number of available CPU cores
const cores = Volt.getNumberOfCores();
console.log('Available Cores:', cores);
console.log('Can run', cores, 'parallel computations');`
    },
    {
      name: 'Get Device Info',
      code: `// Get comprehensive device information
const info = Volt.getDeviceInfo();
console.log('Device Information:');
console.log('Physical Cores:', info.physical_cores);
console.log('Logical Cores:', info.logical_cores);
console.log('Memory:', info.available_memory_mb, 'MB');
console.log('CPU Model:', info.cpu_model);
console.log('Platform:', info.platform);`
    },
    {
      name: 'Optimize for Device',
      code: `// Optimize computation based on device capabilities
const info = Volt.getDeviceInfo();
const cores = Volt.getNumberOfCores();

let batchSize = 100;
if (cores >= 8 && info.available_memory_mb >= 8192) {
  batchSize = 1000; // Large batch for powerful devices
} else if (cores <= 4) {
  batchSize = 50; // Small batch for limited devices
}

console.log('Optimal batch size:', batchSize);`
    }
  ];

  return (
    <DocLayout currentPage="device-apis">
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem' }}>Device APIs</h1>
        <p style={{ color: '#9ca3af', fontSize: '0.95rem', marginBottom: '3rem' }}>Query device capabilities and optimize for your target hardware</p>

        {/* Overview */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem' }}>Overview</h2>
          <p style={{ color: '#d1d5db', marginBottom: '1rem', lineHeight: '1.6' }}>
            The Device APIs provide runtime access to hardware information. Query the number of CPU cores, available memory, CPU model, and platform details to optimize your computations and adapt to different devices.
          </p>
          <p style={{ color: '#d1d5db', lineHeight: '1.6' }}>
            Perfect for adaptive algorithms, scaling computations based on device capabilities, and ensuring optimal performance across different hardware.
          </p>
        </section>

        {/* Quick Start */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem' }}>Quick Start</h2>
          
          <pre style={{ background: '#0f172a', padding: '1.5rem', borderRadius: '0.5rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto', border: '1px solid rgba(139, 92, 246, 0.2)', marginBottom: '1.5rem' }}>
{`const Volt = require('@volt-core/node');

// Get core count
const cores = Volt.getNumberOfCores();
console.log('Cores:', cores);

// Get full device info
const info = Volt.getDeviceInfo();
console.log('Device:', info);`}
          </pre>
        </section>

        {/* API Methods */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem' }}>API Methods</h2>
          
          {/* getNumberOfCores */}
          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)', marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '600', color: 'white', marginBottom: '0.75rem', fontFamily: 'monospace' }}>getNumberOfCores(): number</h3>
            <p style={{ color: '#d1d5db', marginBottom: '1rem', fontSize: '0.95rem' }}>Returns the number of logical CPU cores available on the system.</p>
            
            <p style={{ color: '#a78bfa', fontSize: '0.9rem', fontWeight: '600', marginBottom: '0.5rem' }}>Returns:</p>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto', marginBottom: '1rem', fontSize: '0.85rem' }}>
8 // On an 8-core system
            </pre>

            <p style={{ color: '#a78bfa', fontSize: '0.9rem', fontWeight: '600', marginBottom: '0.5rem' }}>Example:</p>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto', fontSize: '0.85rem' }}>
{`const cores = Volt.getNumberOfCores();
if (cores >= 8) {
  // Run heavy computation
} else {
  // Run light computation
}`}
            </pre>
          </div>

          {/* getDeviceInfo */}
          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)', marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '600', color: 'white', marginBottom: '0.75rem', fontFamily: 'monospace' }}>getDeviceInfo(): DeviceInfo</h3>
            <p style={{ color: '#d1d5db', marginBottom: '1rem', fontSize: '0.95rem' }}>Returns comprehensive device information including CPU cores, memory, model, and platform.</p>
            
            <p style={{ color: '#a78bfa', fontSize: '0.9rem', fontWeight: '600', marginBottom: '0.5rem' }}>Returns:</p>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto', fontSize: '0.85rem' }}>
{`{
  physical_cores: number,      // Physical CPU cores
  logical_cores: number,       // Logical cores (with HT)
  available_memory_mb: number, // Available RAM in MB
  cpu_model: string,           // CPU model name
  platform: string             // Platform (linux/darwin/win32)
}`}
            </pre>

            <p style={{ color: '#a78bfa', fontSize: '0.9rem', fontWeight: '600', marginBottom: '0.5rem' }}>Example:</p>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto', fontSize: '0.85rem' }}>
{`const info = Volt.getDeviceInfo();
console.log(\`Device: \${info.cpu_model}\`);
console.log(\`Memory: \${info.available_memory_mb}MB\`);
console.log(\`Platform: \${info.platform}\`);`}
            </pre>
          </div>
        </section>

        {/* Use Cases */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem' }}>Use Cases</h2>
          
          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#22d3ee', marginBottom: '0.75rem' }}>🎯 Adaptive Algorithms</h3>
            <p style={{ color: '#d1d5db', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '0.75rem' }}>Scale batch sizes and parameters based on available cores and memory.</p>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto', fontSize: '0.85rem' }}>
{`const info = Volt.getDeviceInfo();
const batchSize = info.logical_cores >= 16 ? 10000 : 5000;`}
            </pre>
          </div>

          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#22d3ee', marginBottom: '0.75rem' }}>💾 Memory Management</h3>
            <p style={{ color: '#d1d5db', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '0.75rem' }}>Adjust data loading strategy based on available memory.</p>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto', fontSize: '0.85rem' }}>
{`const info = Volt.getDeviceInfo();
if (info.available_memory_mb < 2048) {
  // Load data in chunks
} else {
  // Load all data into memory
}`}
            </pre>
          </div>

          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#22d3ee', marginBottom: '0.75rem' }}>🔧 Platform Detection</h3>
            <p style={{ color: '#d1d5db', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '0.75rem' }}>Use platform-specific optimizations.</p>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto', fontSize: '0.85rem' }}>
{`const info = Volt.getDeviceInfo();
if (info.platform === 'win32') {
  // Windows-specific code
}`}
            </pre>
          </div>
        </section>

        {/* Platform Support */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem' }}>Platform Support</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)', textAlign: 'center' }}>
              <p style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🐧</p>
              <p style={{ color: 'white', fontWeight: '600', marginBottom: '0.25rem' }}>Linux</p>
              <p style={{ color: '#d1d5db', fontSize: '0.85rem' }}>Full support</p>
            </div>

            <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)', textAlign: 'center' }}>
              <p style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🍎</p>
              <p style={{ color: 'white', fontWeight: '600', marginBottom: '0.25rem' }}>macOS</p>
              <p style={{ color: '#d1d5db', fontSize: '0.85rem' }}>Full support</p>
            </div>

            <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)', textAlign: 'center' }}>
              <p style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🪟</p>
              <p style={{ color: 'white', fontWeight: '600', marginBottom: '0.25rem' }}>Windows</p>
              <p style={{ color: '#d1d5db', fontSize: '0.85rem' }}>Full support</p>
            </div>
          </div>
        </section>

        {/* Interactive Playground */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem' }}>🎮 Try It Yourself</h2>
          <p style={{ color: '#d1d5db', marginBottom: '1rem', fontSize: '0.95rem' }}>Edit and run the code examples below:</p>
          <CodePlayground
            initialCode={examples[0].code}
            examples={examples}
          />
        </section>

        {/* Reference Table */}
        <section>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem' }}>Device Info Properties</h2>
          
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', color: '#d1d5db' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid rgba(139, 92, 246, 0.3)' }}>
                  <th style={{ padding: '1rem', textAlign: 'left', color: '#22d3ee', fontWeight: '600' }}>Property</th>
                  <th style={{ padding: '1rem', textAlign: 'left', color: '#22d3ee', fontWeight: '600' }}>Type</th>
                  <th style={{ padding: '1rem', textAlign: 'left', color: '#22d3ee', fontWeight: '600' }}>Description</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid rgba(139, 92, 246, 0.1)' }}>
                  <td style={{ padding: '1rem', fontFamily: 'monospace' }}>physical_cores</td>
                  <td style={{ padding: '1rem' }}>number</td>
                  <td style={{ padding: '1rem' }}>Number of physical CPU cores</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(139, 92, 246, 0.1)' }}>
                  <td style={{ padding: '1rem', fontFamily: 'monospace' }}>logical_cores</td>
                  <td style={{ padding: '1rem' }}>number</td>
                  <td style={{ padding: '1rem' }}>Number of logical cores (includes hyperthreading)</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(139, 92, 246, 0.1)' }}>
                  <td style={{ padding: '1rem', fontFamily: 'monospace' }}>available_memory_mb</td>
                  <td style={{ padding: '1rem' }}>number</td>
                  <td style={{ padding: '1rem' }}>Available RAM in megabytes</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(139, 92, 246, 0.1)' }}>
                  <td style={{ padding: '1rem', fontFamily: 'monospace' }}>cpu_model</td>
                  <td style={{ padding: '1rem' }}>string</td>
                  <td style={{ padding: '1rem' }}>CPU model name</td>
                </tr>
                <tr>
                  <td style={{ padding: '1rem', fontFamily: 'monospace' }}>platform</td>
                  <td style={{ padding: '1rem' }}>string</td>
                  <td style={{ padding: '1rem' }}>Platform: "linux", "darwin", or "win32"</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </DocLayout>
  );
}
