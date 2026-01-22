import React from 'react';
import DocLayout from '../components/DocLayout';

export default function GuidePage() {
  return (
    <DocLayout currentPage="guide">
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'white', marginBottom: '1rem' }}>Getting Started</h1>
        <p style={{ color: '#d1d5db', fontSize: '1.1rem', marginBottom: '3rem', lineHeight: '1.6' }}>
          Welcome to volt-core! This guide will help you get up and running with multi-core JavaScript in minutes.
        </p>

        {/* What is volt-core? */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem' }}>What is volt-core?</h2>
          <p style={{ color: '#d1d5db', marginBottom: '1rem', lineHeight: '1.6' }}>
            <strong style={{ color: 'white' }}>volt-core</strong> is a blazing-fast JavaScript library that unlocks the power of multi-core processors. Run computations in parallel on all available CPU cores, achieving 12-15x speedups on modern systems.
          </p>
          <p style={{ color: '#d1d5db', lineHeight: '1.6' }}>
            With volt-core, you can execute custom functions, perform face recognition, query device capabilities, and scale computations intelligently across platforms.
          </p>
        </section>

        {/* Key Features */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem' }}>Key Features</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
              <p style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>⚡</p>
              <h3 style={{ color: 'white', fontWeight: '600', marginBottom: '0.5rem' }}>12x Faster</h3>
              <p style={{ color: '#d1d5db', fontSize: '0.9rem', lineHeight: '1.5' }}>Get up to 15x speedups on 8-core systems through parallel execution.</p>
            </div>

            <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
              <p style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>🔧</p>
              <h3 style={{ color: 'white', fontWeight: '600', marginBottom: '0.5rem' }}>Custom Functions</h3>
              <p style={{ color: '#d1d5db', fontSize: '0.9rem', lineHeight: '1.5' }}>Run map, filter, reduce, and transform operations in parallel.</p>
            </div>

            <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
              <p style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>👤</p>
              <h3 style={{ color: 'white', fontWeight: '600', marginBottom: '0.5rem' }}>Face Recognition</h3>
              <p style={{ color: '#d1d5db', fontSize: '0.9rem', lineHeight: '1.5' }}>Advanced facial comparison with confidence scoring.</p>
            </div>

            <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
              <p style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>📊</p>
              <h3 style={{ color: 'white', fontWeight: '600', marginBottom: '0.5rem' }}>Device APIs</h3>
              <p style={{ color: '#d1d5db', fontSize: '0.9rem', lineHeight: '1.5' }}>Query cores, memory, CPU model, and platform info.</p>
            </div>

            <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
              <p style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>🌐</p>
              <h3 style={{ color: 'white', fontWeight: '600', marginBottom: '0.5rem' }}>Multi-Platform</h3>
              <p style={{ color: '#d1d5db', fontSize: '0.9rem', lineHeight: '1.5' }}>Works on Node.js, browsers, and React Native.</p>
            </div>

            <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
              <p style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>✅</p>
              <h3 style={{ color: 'white', fontWeight: '600', marginBottom: '0.5rem' }}>Type Safe</h3>
              <p style={{ color: '#d1d5db', fontSize: '0.9rem', lineHeight: '1.5' }}>Full TypeScript support with IDE autocomplete.</p>
            </div>
          </div>
        </section>

        {/* 5-Minute Tutorial */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem' }}>5-Minute Tutorial</h2>

          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: 'white', marginBottom: '0.75rem' }}>Step 1: Installation</h3>
            <p style={{ color: '#d1d5db', marginBottom: '0.75rem', fontSize: '0.95rem' }}>Install volt-core via npm:</p>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto' }}>npm install @volt-core/node</pre>
          </div>

          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: 'white', marginBottom: '0.75rem' }}>Step 2: Import</h3>
            <p style={{ color: '#d1d5db', marginBottom: '0.75rem', fontSize: '0.95rem' }}>Import the library in your code:</p>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto' }}>const Volt = require('@volt-core/node');</pre>
          </div>

          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: 'white', marginBottom: '0.75rem' }}>Step 3: Get Device Info</h3>
            <p style={{ color: '#d1d5db', marginBottom: '0.75rem', fontSize: '0.95rem' }}>Query your device capabilities:</p>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto' }}>
{`const cores = Volt.getNumberOfCores();
const info = Volt.getDeviceInfo();

console.log('Cores:', cores);
console.log('Memory:', info.available_memory_mb, 'MB');`}
            </pre>
          </div>

          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: 'white', marginBottom: '0.75rem' }}>Step 4: Run a Computation</h3>
            <p style={{ color: '#d1d5db', marginBottom: '0.75rem', fontSize: '0.95rem' }}>Execute custom functions in parallel:</p>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto' }}>
{`// Map: multiply each by 2
const data = [1, 2, 3, 4, 5];
const doubled = Volt.customFunction(data, 'map');

console.log(doubled); // [2, 4, 6, 8, 10]`}
            </pre>
          </div>
        </section>

        {/* Common Patterns */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem' }}>Common Patterns</h2>

          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#22d3ee', marginBottom: '0.75rem' }}>💡 Batch Processing</h3>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto', fontSize: '0.85rem' }}>
{`// Process large datasets in batches
const data = largeDataset;
const batchSize = Volt.getNumberOfCores() * 100;

for (let i = 0; i < data.length; i += batchSize) {
  const batch = data.slice(i, i + batchSize);
  const result = Volt.customFunction(batch, 'map');
  processBatch(result);
}`}
            </pre>
          </div>

          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#22d3ee', marginBottom: '0.75rem' }}>💡 Adaptive Performance</h3>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto', fontSize: '0.85rem' }}>
{`// Adapt to device capabilities
const info = Volt.getDeviceInfo();
const isLowPower = info.logical_cores <= 4;
const isLowMemory = info.available_memory_mb < 2048;

if (isLowPower || isLowMemory) {
  runLightComputation();
} else {
  runHeavyComputation();
}`}
            </pre>
          </div>
        </section>

        {/* Next Steps */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem' }}>Next Steps</h2>
          
          <ul style={{ listStyle: 'none', padding: 0, color: '#d1d5db' }}>
            <li style={{ marginBottom: '1rem', padding: '1rem', background: 'rgba(51, 65, 85, 0.3)', borderLeft: '3px solid #06b6d4', borderRadius: '0.25rem' }}>
              <strong style={{ color: 'white' }}>📦 Installation:</strong> Head to the <a href="/docs/install" style={{ color: '#22d3ee', textDecoration: 'none', fontWeight: '600' }}>Installation Guide</a> for platform-specific instructions.
            </li>
            <li style={{ marginBottom: '1rem', padding: '1rem', background: 'rgba(51, 65, 85, 0.3)', borderLeft: '3px solid #06b6d4', borderRadius: '0.25rem' }}>
              <strong style={{ color: 'white' }}>🔧 Custom Functions:</strong> Learn about <a href="/docs/custom-functions" style={{ color: '#22d3ee', textDecoration: 'none', fontWeight: '600' }}>Custom Functions</a> and parallel operations.
            </li>
            <li style={{ marginBottom: '1rem', padding: '1rem', background: 'rgba(51, 65, 85, 0.3)', borderLeft: '3px solid #06b6d4', borderRadius: '0.25rem' }}>
              <strong style={{ color: 'white' }}>👤 Face Recognition:</strong> Explore <a href="/docs/face-recognition" style={{ color: '#22d3ee', textDecoration: 'none', fontWeight: '600' }}>Face Recognition</a> capabilities.
            </li>
            <li style={{ padding: '1rem', background: 'rgba(51, 65, 85, 0.3)', borderLeft: '3px solid #06b6d4', borderRadius: '0.25rem' }}>
              <strong style={{ color: 'white' }}>📊 Device APIs:</strong> Query device info with <a href="/docs/device-apis" style={{ color: '#22d3ee', textDecoration: 'none', fontWeight: '600' }}>Device APIs</a>.
            </li>
          </ul>
        </section>

        {/* Tips */}
        <section>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem' }}>💡 Pro Tips</h2>
          
          <ul style={{ listStyle: 'none', padding: 0, color: '#d1d5db' }}>
            <li style={{ marginBottom: '0.75rem', paddingLeft: '2rem', position: 'relative' }}>
              <span style={{ position: 'absolute', left: 0, color: '#22d3ee' }}>✓</span>
              Always check device cores before scaling computations
            </li>
            <li style={{ marginBottom: '0.75rem', paddingLeft: '2rem', position: 'relative' }}>
              <span style={{ position: 'absolute', left: 0, color: '#22d3ee' }}>✓</span>
              Batch large datasets to maximize parallel efficiency
            </li>
            <li style={{ marginBottom: '0.75rem', paddingLeft: '2rem', position: 'relative' }}>
              <span style={{ position: 'absolute', left: 0, color: '#22d3ee' }}>✓</span>
              Use TypeScript for better IDE support and error checking
            </li>
            <li style={{ paddingLeft: '2rem', position: 'relative' }}>
              <span style={{ position: 'absolute', left: 0, color: '#22d3ee' }}>✓</span>
              Monitor memory usage on low-memory devices
            </li>
          </ul>
        </section>
      </div>
    </DocLayout>
  );
}
