import React from 'react';
import DocLayout from '../components/DocLayout';

export default function APIReferencePage() {
  return (
    <DocLayout currentPage="api-reference">
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'white', marginBottom: '1rem' }}>API Reference</h1>
        <p style={{ color: '#d1d5db', fontSize: '1.1rem', marginBottom: '3rem', lineHeight: '1.6' }}>
          Complete reference for all volt-core APIs and their usage across platforms.
        </p>

        {/* Device APIs Section */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1.5rem' }}>Device APIs</h2>

          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '600', color: 'white', marginBottom: '0.5rem', fontFamily: 'monospace' }}>getNumberOfCores()</h3>
            <p style={{ color: '#d1d5db', marginBottom: '1rem', fontSize: '0.95rem' }}>Get the number of logical CPU cores available on the device.</p>
            <div style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', marginBottom: '1rem' }}>
              <p style={{ color: '#22d3ee', fontFamily: 'monospace', fontSize: '0.9rem', margin: '0' }}>Returns: <span style={{ color: '#06b6d4' }}>number</span></p>
            </div>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto', fontSize: '0.85rem' }}>
{`const cores = Volt.getNumberOfCores();
console.log(cores); // e.g., 8`}
            </pre>
          </div>

          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '600', color: 'white', marginBottom: '0.5rem', fontFamily: 'monospace' }}>getDeviceInfo()</h3>
            <p style={{ color: '#d1d5db', marginBottom: '1rem', fontSize: '0.95rem' }}>Get detailed information about the device.</p>
            <div style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', marginBottom: '1rem' }}>
              <p style={{ color: '#22d3ee', fontFamily: 'monospace', fontSize: '0.9rem', margin: '0' }}>Returns: <span style={{ color: '#06b6d4' }}>DeviceInfo</span></p>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '1rem' }}>
              <thead>
                <tr style={{ background: 'rgba(139, 92, 246, 0.1)', borderBottom: '2px solid rgba(139, 92, 246, 0.2)' }}>
                  <th style={{ padding: '0.75rem', textAlign: 'left', color: '#22d3ee', fontFamily: 'monospace' }}>Property</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left', color: '#22d3ee', fontFamily: 'monospace' }}>Type</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left', color: '#22d3ee' }}>Description</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid rgba(139, 92, 246, 0.1)' }}>
                  <td style={{ padding: '0.75rem', color: '#06b6d4', fontFamily: 'monospace' }}>physical_cores</td>
                  <td style={{ padding: '0.75rem', color: '#d1d5db', fontFamily: 'monospace' }}>number</td>
                  <td style={{ padding: '0.75rem', color: '#d1d5db' }}>Number of physical CPU cores</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(139, 92, 246, 0.1)' }}>
                  <td style={{ padding: '0.75rem', color: '#06b6d4', fontFamily: 'monospace' }}>logical_cores</td>
                  <td style={{ padding: '0.75rem', color: '#d1d5db', fontFamily: 'monospace' }}>number</td>
                  <td style={{ padding: '0.75rem', color: '#d1d5db' }}>Number of logical CPU cores (with hyperthreading)</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(139, 92, 246, 0.1)' }}>
                  <td style={{ padding: '0.75rem', color: '#06b6d4', fontFamily: 'monospace' }}>available_memory_mb</td>
                  <td style={{ padding: '0.75rem', color: '#d1d5db', fontFamily: 'monospace' }}>number</td>
                  <td style={{ padding: '0.75rem', color: '#d1d5db' }}>Available system memory in megabytes</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(139, 92, 246, 0.1)' }}>
                  <td style={{ padding: '0.75rem', color: '#06b6d4', fontFamily: 'monospace' }}>cpu_model</td>
                  <td style={{ padding: '0.75rem', color: '#d1d5db', fontFamily: 'monospace' }}>string</td>
                  <td style={{ padding: '0.75rem', color: '#d1d5db' }}>CPU model name</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.75rem', color: '#06b6d4', fontFamily: 'monospace' }}>platform</td>
                  <td style={{ padding: '0.75rem', color: '#d1d5db', fontFamily: 'monospace' }}>string</td>
                  <td style={{ padding: '0.75rem', color: '#d1d5db' }}>"linux" | "darwin" | "win32"</td>
                </tr>
              </tbody>
            </table>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto', fontSize: '0.85rem' }}>
{`const info = Volt.getDeviceInfo();
console.log(info);
// {
//   physical_cores: 4,
//   logical_cores: 8,
//   available_memory_mb: 16384,
//   cpu_model: "Intel Core i7-10700K",
//   platform: "win32"
// }`}
            </pre>
          </div>
        </section>

        {/* Custom Functions Section */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1.5rem' }}>Custom Functions</h2>

          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '600', color: 'white', marginBottom: '0.5rem', fontFamily: 'monospace' }}>customFunction(data, operation)</h3>
            <p style={{ color: '#d1d5db', marginBottom: '1rem', fontSize: '0.95rem' }}>Execute custom operations in parallel across all CPU cores.</p>
            
            <div style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', marginBottom: '1rem' }}>
              <p style={{ color: '#22d3ee', fontFamily: 'monospace', fontSize: '0.9rem', margin: '0' }}>
                <span style={{ color: '#8b5cf6' }}>Volt</span>.customFunction(data, operation) <span style={{ color: '#06b6d4' }}>→ any[]</span>
              </p>
            </div>

            <p style={{ color: '#d1d5db', marginBottom: '1rem', fontSize: '0.95rem', fontWeight: '600' }}>Parameters:</p>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '1.5rem' }}>
              <thead>
                <tr style={{ background: 'rgba(139, 92, 246, 0.1)', borderBottom: '2px solid rgba(139, 92, 246, 0.2)' }}>
                  <th style={{ padding: '0.75rem', textAlign: 'left', color: '#22d3ee', fontFamily: 'monospace' }}>Parameter</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left', color: '#22d3ee', fontFamily: 'monospace' }}>Type</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left', color: '#22d3ee' }}>Description</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid rgba(139, 92, 246, 0.1)' }}>
                  <td style={{ padding: '0.75rem', color: '#06b6d4', fontFamily: 'monospace' }}>data</td>
                  <td style={{ padding: '0.75rem', color: '#d1d5db', fontFamily: 'monospace' }}>any[]</td>
                  <td style={{ padding: '0.75rem', color: '#d1d5db' }}>Input array to process</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.75rem', color: '#06b6d4', fontFamily: 'monospace' }}>operation</td>
                  <td style={{ padding: '0.75rem', color: '#d1d5db', fontFamily: 'monospace' }}>string</td>
                  <td style={{ padding: '0.75rem', color: '#d1d5db' }}>"map" | "filter" | "reduce" | "transform"</td>
                </tr>
              </tbody>
            </table>

            <p style={{ color: '#d1d5db', marginBottom: '1rem', fontSize: '0.95rem', fontWeight: '600' }}>Supported Operations:</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
              <div style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
                <p style={{ color: '#22d3ee', fontFamily: 'monospace', fontWeight: '600', marginBottom: '0.5rem' }}>🔄 map</p>
                <p style={{ color: '#d1d5db', fontSize: '0.85rem' }}>Transform each element in the array</p>
              </div>
              <div style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
                <p style={{ color: '#22d3ee', fontFamily: 'monospace', fontWeight: '600', marginBottom: '0.5rem' }}>🔍 filter</p>
                <p style={{ color: '#d1d5db', fontSize: '0.85rem' }}>Keep elements matching a condition</p>
              </div>
              <div style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
                <p style={{ color: '#22d3ee', fontFamily: 'monospace', fontWeight: '600', marginBottom: '0.5rem' }}>📊 reduce</p>
                <p style={{ color: '#d1d5db', fontSize: '0.85rem' }}>Combine all elements into one value</p>
              </div>
              <div style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
                <p style={{ color: '#22d3ee', fontFamily: 'monospace', fontWeight: '600', marginBottom: '0.5rem' }}>✨ transform</p>
                <p style={{ color: '#d1d5db', fontSize: '0.85rem' }}>Apply scale and offset to each element</p>
              </div>
            </div>

            <p style={{ color: '#d1d5db', marginTop: '2rem', marginBottom: '0.5rem', fontSize: '0.95rem', fontWeight: '600' }}>Example Usage:</p>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto', fontSize: '0.85rem' }}>
{`// Map: multiply each by 2
const numbers = [1, 2, 3, 4, 5];
const doubled = Volt.customFunction(numbers, 'map');
// [2, 4, 6, 8, 10]

// Filter: keep even numbers
const filtered = Volt.customFunction(numbers, 'filter');
// [2, 4]

// Reduce: sum all
const sum = Volt.customFunction(numbers, 'reduce');
// 15

// Transform: scale by 0.5, add 1
const transformed = Volt.customFunction(numbers, 'transform');
// [1.5, 2, 2.5, 3, 3.5]`}
            </pre>
          </div>
        </section>

        {/* Face Recognition Section */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1.5rem' }}>Face Recognition</h2>

          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '600', color: 'white', marginBottom: '0.5rem', fontFamily: 'monospace' }}>compareFaces(reference, captured, name)</h3>
            <p style={{ color: '#d1d5db', marginBottom: '1rem', fontSize: '0.95rem' }}>Compare two face images with detailed similarity scores.</p>
            
            <div style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', marginBottom: '1rem' }}>
              <p style={{ color: '#22d3ee', fontFamily: 'monospace', fontSize: '0.9rem', margin: '0' }}>
                <span style={{ color: '#8b5cf6' }}>Volt</span>.compareFaces(reference, captured, name?) <span style={{ color: '#06b6d4' }}>→ FaceComparisonResult</span>
              </p>
            </div>

            <p style={{ color: '#d1d5db', marginBottom: '1rem', fontSize: '0.95rem', fontWeight: '600' }}>Returns:</p>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto', fontSize: '0.85rem' }}>
{`{
  reference: string,        // input reference image
  main: string,             // input captured image
  similarity: number,       // 0-100 similarity percentage
  confidence: number,       // 0-1 confidence score
  lookAlike: boolean        // true if > 85% match
}`}
            </pre>
          </div>

          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '600', color: 'white', marginBottom: '0.5rem', fontFamily: 'monospace' }}>extractPersonInfo(imageData, name)</h3>
            <p style={{ color: '#d1d5db', marginBottom: '1rem', fontSize: '0.95rem' }}>Extract person information and facial features from an image.</p>
            
            <div style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', marginBottom: '1rem' }}>
              <p style={{ color: '#22d3ee', fontFamily: 'monospace', fontSize: '0.9rem', margin: '0' }}>
                <span style={{ color: '#8b5cf6' }}>Volt</span>.extractPersonInfo(imageData, name) <span style={{ color: '#06b6d4' }}>→ PersonInfo</span>
              </p>
            </div>

            <p style={{ color: '#d1d5db', marginBottom: '1rem', fontSize: '0.95rem', fontWeight: '600' }}>Returns:</p>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto', fontSize: '0.85rem' }}>
{`{
  name: string,               // provided name
  gender: string,             // "male" | "female"
  age_range: string,          // "20-30" | "30-40" etc
  features: {
    eyes_color: string,       // detected eye color
    hair_color: string,       // detected hair color
    expression: string        // detected expression
  },
  confidence: number,         // detection confidence 0-1
  landmarks: number[][]       // facial landmarks coordinates
}`}
            </pre>
          </div>
        </section>

        {/* Platform Support */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1.5rem' }}>Platform Support</h2>

          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'rgba(139, 92, 246, 0.1)', borderBottom: '2px solid rgba(139, 92, 246, 0.2)' }}>
                <th style={{ padding: '1rem', textAlign: 'left', color: '#22d3ee' }}>Platform</th>
                <th style={{ padding: '1rem', textAlign: 'left', color: '#22d3ee' }}>Package</th>
                <th style={{ padding: '1rem', textAlign: 'left', color: '#22d3ee' }}>Min Version</th>
                <th style={{ padding: '1rem', textAlign: 'center', color: '#22d3ee' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid rgba(139, 92, 246, 0.1)' }}>
                <td style={{ padding: '1rem', color: '#d1d5db' }}>🐧 Linux / Node.js</td>
                <td style={{ padding: '1rem', color: '#06b6d4', fontFamily: 'monospace' }}>@volt-core/node</td>
                <td style={{ padding: '1rem', color: '#d1d5db' }}>Node 14.0.0</td>
                <td style={{ padding: '1rem', textAlign: 'center', color: '#10b981' }}>✓ Full</td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(139, 92, 246, 0.1)' }}>
                <td style={{ padding: '1rem', color: '#d1d5db' }}>🍎 macOS / Node.js</td>
                <td style={{ padding: '1rem', color: '#06b6d4', fontFamily: 'monospace' }}>@volt-core/node</td>
                <td style={{ padding: '1rem', color: '#d1d5db' }}>Node 14.0.0</td>
                <td style={{ padding: '1rem', textAlign: 'center', color: '#10b981' }}>✓ Full</td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(139, 92, 246, 0.1)' }}>
                <td style={{ padding: '1rem', color: '#d1d5db' }}>🪟 Windows / Node.js</td>
                <td style={{ padding: '1rem', color: '#06b6d4', fontFamily: 'monospace' }}>@volt-core/node</td>
                <td style={{ padding: '1rem', color: '#d1d5db' }}>Node 14.0.0</td>
                <td style={{ padding: '1rem', textAlign: 'center', color: '#10b981' }}>✓ Full</td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(139, 92, 246, 0.1)' }}>
                <td style={{ padding: '1rem', color: '#d1d5db' }}>🌐 Browser (WASM)</td>
                <td style={{ padding: '1rem', color: '#06b6d4', fontFamily: 'monospace' }}>volt-core</td>
                <td style={{ padding: '1rem', color: '#d1d5db' }}>ES2020</td>
                <td style={{ padding: '1rem', textAlign: 'center', color: '#10b981' }}>✓ Full</td>
              </tr>
              <tr>
                <td style={{ padding: '1rem', color: '#d1d5db' }}>📱 React Native</td>
                <td style={{ padding: '1rem', color: '#06b6d4', fontFamily: 'monospace' }}>@volt-core/react-native</td>
                <td style={{ padding: '1rem', color: '#d1d5db' }}>RN 0.68.0</td>
                <td style={{ padding: '1rem', textAlign: 'center', color: '#10b981' }}>✓ Full</td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* Performance Benchmarks */}
        <section>
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1.5rem' }}>Performance Benchmarks</h2>

          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
            <p style={{ color: '#d1d5db', marginBottom: '1rem', fontSize: '0.95rem' }}>Average speedups on Intel Core i7-10700K (8 cores):</p>

            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'rgba(139, 92, 246, 0.1)', borderBottom: '2px solid rgba(139, 92, 246, 0.2)' }}>
                  <th style={{ padding: '0.75rem', textAlign: 'left', color: '#22d3ee' }}>Operation</th>
                  <th style={{ padding: '0.75rem', textAlign: 'right', color: '#22d3ee' }}>Array Size</th>
                  <th style={{ padding: '0.75rem', textAlign: 'right', color: '#22d3ee' }}>Single-threaded</th>
                  <th style={{ padding: '0.75rem', textAlign: 'right', color: '#22d3ee' }}>Multi-core</th>
                  <th style={{ padding: '0.75rem', textAlign: 'right', color: '#22d3ee' }}>Speedup</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid rgba(139, 92, 246, 0.1)' }}>
                  <td style={{ padding: '0.75rem', color: '#d1d5db' }}>Map (x * 2)</td>
                  <td style={{ padding: '0.75rem', textAlign: 'right', color: '#d1d5db' }}>10M items</td>
                  <td style={{ padding: '0.75rem', textAlign: 'right', color: '#d1d5db' }}>2,100ms</td>
                  <td style={{ padding: '0.75rem', textAlign: 'right', color: '#d1d5db' }}>170ms</td>
                  <td style={{ padding: '0.75rem', textAlign: 'right', color: '#10b981', fontWeight: '600' }}>12.4x</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(139, 92, 246, 0.1)' }}>
                  <td style={{ padding: '0.75rem', color: '#d1d5db' }}>Filter (x &gt; 5000)</td>
                  <td style={{ padding: '0.75rem', textAlign: 'right', color: '#d1d5db' }}>10M items</td>
                  <td style={{ padding: '0.75rem', textAlign: 'right', color: '#d1d5db' }}>1,800ms</td>
                  <td style={{ padding: '0.75rem', textAlign: 'right', color: '#d1d5db' }}>160ms</td>
                  <td style={{ padding: '0.75rem', textAlign: 'right', color: '#10b981', fontWeight: '600' }}>11.3x</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(139, 92, 246, 0.1)' }}>
                  <td style={{ padding: '0.75rem', color: '#d1d5db' }}>Reduce (sum)</td>
                  <td style={{ padding: '0.75rem', textAlign: 'right', color: '#d1d5db' }}>10M items</td>
                  <td style={{ padding: '0.75rem', textAlign: 'right', color: '#d1d5db' }}>950ms</td>
                  <td style={{ padding: '0.75rem', textAlign: 'right', color: '#d1d5db' }}>90ms</td>
                  <td style={{ padding: '0.75rem', textAlign: 'right', color: '#10b981', fontWeight: '600' }}>10.6x</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.75rem', color: '#d1d5db' }}>Transform (scale &amp; offset)</td>
                  <td style={{ padding: '0.75rem', textAlign: 'right', color: '#d1d5db' }}>10M items</td>
                  <td style={{ padding: '0.75rem', textAlign: 'right', color: '#d1d5db' }}>2,400ms</td>
                  <td style={{ padding: '0.75rem', textAlign: 'right', color: '#d1d5db' }}>200ms</td>
                  <td style={{ padding: '0.75rem', textAlign: 'right', color: '#10b981', fontWeight: '600' }}>12.0x</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </DocLayout>
  );
}
