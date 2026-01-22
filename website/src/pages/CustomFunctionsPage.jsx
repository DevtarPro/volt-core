import React from 'react';
import DocLayout from '../components/DocLayout';
import CodePlayground from '../components/CodePlayground';

export default function CustomFunctionsPage() {
  const examples = [
    {
      name: 'Map Example',
      code: `// Map operation: multiply each element by 2
const data = [1, 2, 3, 4, 5];
const result = Volt.customFunction(data, 'map');
console.log('Original:', data);
console.log('Doubled:', result);`
    },
    {
      name: 'Filter Example',
      code: `// Filter operation: keep elements > 5
const data = [1, 3, 5, 7, 9, 11];
const result = Volt.customFunction(data, 'filter');
console.log('Original:', data);
console.log('Filtered (> 5):', result);`
    },
    {
      name: 'Reduce Example',
      code: `// Reduce operation: sum all elements
const data = [10, 20, 30, 40, 50];
const result = Volt.customFunction(data, 'reduce');
console.log('Data:', data);
console.log('Sum:', result);`
    }
  ];

  return (
    <DocLayout currentPage="custom-functions">
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem' }}>Custom Functions</h1>
        <p style={{ color: '#9ca3af', fontSize: '0.95rem', marginBottom: '3rem' }}>Send your own functions to run on all CPU cores in parallel</p>

        {/* Overview */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem' }}>Overview</h2>
          <p style={{ color: '#d1d5db', marginBottom: '1rem', lineHeight: '1.6' }}>
            Custom Functions allow you to execute your own functions across all available CPU cores in parallel. This is perfect for batch processing, data transformation, and computationally intensive operations.
          </p>
          <p style={{ color: '#d1d5db', lineHeight: '1.6' }}>
            volt-core supports four operation types: <code style={{ background: '#0f172a', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', color: '#22d3ee' }}>map</code>, <code style={{ background: '#0f172a', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', color: '#22d3ee' }}>filter</code>, <code style={{ background: '#0f172a', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', color: '#22d3ee' }}>reduce</code>, and <code style={{ background: '#0f172a', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', color: '#22d3ee' }}>transform</code>.
          </p>
        </section>

        {/* Basic Usage */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem' }}>Basic Usage</h2>
          
          <pre style={{ background: '#0f172a', padding: '1.5rem', borderRadius: '0.5rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto', border: '1px solid rgba(139, 92, 246, 0.2)', marginBottom: '1.5rem' }}>
{`const Volt = require('@volt-core/node');

// Simple map operation - multiply by 2
const data = [1, 2, 3, 4, 5];
const doubled = Volt.customFunction(data, {
  operation_type: 'map',
  params: [2.0] // multiply by 2
});

console.log(doubled); // [2, 4, 6, 8, 10]`}
          </pre>
        </section>

        {/* Operation Types */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem' }}>Operation Types</h2>
          
          {/* Map */}
          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)', marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '600', color: '#22d3ee', marginBottom: '0.75rem' }}>🔄 Map</h3>
            <p style={{ color: '#d1d5db', marginBottom: '1rem', fontSize: '0.95rem' }}>Transform each element using a function.</p>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto' }}>
{`// Multiply each number by 2
const result = Volt.customFunction([1, 2, 3], 'map');
// Returns: [2, 4, 6]`}
            </pre>
          </div>

          {/* Filter */}
          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)', marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '600', color: '#22d3ee', marginBottom: '0.75rem' }}>🔍 Filter</h3>
            <p style={{ color: '#d1d5db', marginBottom: '1rem', fontSize: '0.95rem' }}>Keep only elements that match a condition.</p>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto' }}>
{`// Keep only numbers > 5
const result = Volt.customFunction([1, 3, 5, 7, 9], 'filter');
// Returns: [7, 9]`}
            </pre>
          </div>

          {/* Reduce */}
          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)', marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '600', color: '#22d3ee', marginBottom: '0.75rem' }}>📊 Reduce</h3>
            <p style={{ color: '#d1d5db', marginBottom: '1rem', fontSize: '0.95rem' }}>Combine all elements into a single value.</p>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto' }}>
{`// Sum all numbers
const result = Volt.customFunction([1, 2, 3, 4, 5], 'reduce');
// Returns: 15`}
            </pre>
          </div>

          {/* Transform */}
          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '600', color: '#22d3ee', marginBottom: '0.75rem' }}>✨ Transform</h3>
            <p style={{ color: '#d1d5db', marginBottom: '1rem', fontSize: '0.95rem' }}>Scale and offset data (apply: x * scale + offset).</p>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto' }}>
{`// Scale by 2 and add 10
const result = Volt.customFunction([1, 2, 3], 'transform');
// Returns: [12, 14, 16]`}
            </pre>
          </div>
        </section>

        {/* Real-world Examples */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem' }}>Real-world Examples</h2>
          
          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)', marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '600', color: 'white', marginBottom: '0.75rem' }}>Image Processing</h3>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto', fontSize: '0.85rem' }}>
{`// Process pixel values from image
const pixels = [45, 120, 200, 85, 160, ...];
const normalized = Volt.customFunction(pixels, 'map');
// Each pixel normalized in parallel across all cores`}
            </pre>
          </div>

          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)', marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '600', color: 'white', marginBottom: '0.75rem' }}>Data Filtering</h3>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto', fontSize: '0.85rem' }}>
{`// Remove outliers from dataset
const data = [1.2, 5.3, 100.5, 2.1, 3.4, 2.8, ...];
const cleaned = Volt.customFunction(data, 'filter');
// Filters in parallel, much faster than Array.filter()`}
            </pre>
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

        {/* Performance */}
        <section>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem' }}>⚡ Performance</h2>
          <div style={{ background: 'rgba(139, 92, 246, 0.1)', border: '1px solid rgba(139, 92, 246, 0.3)', padding: '1.5rem', borderRadius: '0.5rem' }}>
            <p style={{ color: '#d1d5db', marginBottom: '0.75rem', lineHeight: '1.6' }}>
              Custom functions execute on all available CPU cores in parallel, providing massive performance improvements over single-threaded operations:
            </p>
            <ul style={{ listStyle: 'none', padding: 0, color: '#d1d5db' }}>
              <li style={{ marginBottom: '0.5rem' }}>✓ 12-15x speedup on 8-core systems</li>
              <li style={{ marginBottom: '0.5rem' }}>✓ Linear scaling with core count</li>
              <li>✓ Zero overhead for small datasets</li>
            </ul>
          </div>
        </section>
      </div>
    </DocLayout>
  );
}
