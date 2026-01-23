import React, { useState } from 'react'
import { Search, BarChart3, Zap, Filter, Code2, BookOpen } from 'lucide-react'
import InteractivePlayground from '../components/InteractivePlayground'

export default function APIReferencePage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const operations = [
    {
      name: 'sort_parallel',
      category: 'data-processing',
      speedup: '15x',
      description: 'Sort large arrays in parallel across CPU cores',
      params: [
        { name: 'data', type: 'number[]', description: 'Array of numbers to sort' },
        { name: 'order', type: 'string', description: 'asc or desc (default: asc)' }
      ],
      example: `{
  "operation": "sort_parallel",
  "data": [64, 34, 25, 12, 22, 11, 90]
}`,
      benchmark: 'Sort 100K items: 450ms → 30ms'
    },
    {
      name: 'reduce_sum',
      category: 'data-processing',
      speedup: '14x',
      description: 'Sum array elements in parallel',
      params: [
        { name: 'data', type: 'number[]', description: 'Array to sum' }
      ],
      example: `{
  "operation": "reduce_sum",
  "data": [10, 20, 30, 40]
}`,
      benchmark: 'Sum 100K items: 2.1s → 150ms'
    },
    {
      name: 'map_parallel',
      category: 'data-processing',
      speedup: '12x',
      description: 'Apply transformation to array in parallel',
      params: [
        { name: 'data', type: 'number[]', description: 'Input array' },
        { name: 'operation', type: 'string', description: 'square, cube, sqrt' }
      ],
      example: `{
  "operation": "map_parallel",
  "data": [1, 2, 3, 4],
  "map_op": "square"
}`,
      benchmark: 'Map 100K items: 340ms → 28ms'
    },
    {
      name: 'json_parse',
      category: 'parsing',
      speedup: '13x',
      description: 'Parse large JSON strings in parallel chunks',
      params: [
        { name: 'data', type: 'string', description: 'JSON string to parse' }
      ],
      example: `{
  "operation": "json_parse",
  "data": "[{\\"id\\":1},{\\"id\\":2}]"
}`,
      benchmark: 'Parse 10M JSON: 4.2s → 1.1s'
    },
    {
      name: 'gaussian_blur',
      category: 'image-processing',
      speedup: '12x',
      description: 'Apply Gaussian blur to image data in parallel',
      params: [
        { name: 'data', type: 'number[]', description: 'Pixel data' },
        { name: 'width', type: 'number', description: 'Image width' },
        { name: 'height', type: 'number', description: 'Image height' },
        { name: 'radius', type: 'number', description: 'Blur radius (default: 3)' }
      ],
      example: `{
  "operation": "gaussian_blur",
  "data": [255, 128, 64, ...],
  "width": 1000,
  "height": 1000,
  "radius": 5
}`,
      benchmark: '1000x1000 image: 12s → 3s'
    },
    {
      name: 'edge_detect',
      category: 'image-processing',
      speedup: '10x',
      description: 'Detect edges using Sobel operator',
      params: [
        { name: 'data', type: 'number[]', description: 'Pixel data' },
        { name: 'width', type: 'number', description: 'Image width' },
        { name: 'height', type: 'number', description: 'Image height' }
      ],
      example: `{
  "operation": "edge_detect",
  "data": [255, 128, 64, ...],
  "width": 1000,
  "height": 1000
}`,
      benchmark: '1000x1000 image: 8s → 800ms'
    },
    {
      name: 'face_detect',
      category: 'image-processing',
      speedup: '8x',
      description: 'Detect faces in image using parallel processing',
      params: [
        { name: 'data', type: 'number[]', description: 'Image pixel data' },
        { name: 'width', type: 'number', description: 'Image width' },
        { name: 'height', type: 'number', description: 'Image height' }
      ],
      example: `{
  "operation": "face_detect",
  "data": [255, 128, 64, ...],
  "width": 1920,
  "height": 1080
}`,
      benchmark: '1080p image: 2.4s → 300ms'
    },
    {
      name: 'matrix_multiply',
      category: 'math',
      speedup: '12x',
      description: 'Multiply matrices in parallel',
      params: [
        { name: 'matrix_a', type: 'number[][]', description: 'First matrix' },
        { name: 'matrix_b', type: 'number[][]', description: 'Second matrix' }
      ],
      example: `{
  "operation": "matrix_multiply",
  "matrix_a": [[1,2],[3,4]],
  "matrix_b": [[5,6],[7,8]]
}`,
      benchmark: '100x100 matrices: 234ms → 19ms'
    },
    {
      name: 'fft_forward',
      category: 'math',
      speedup: '10x',
      description: 'Fast Fourier Transform for signal analysis',
      params: [
        { name: 'data', type: 'number[]', description: 'Input signal (power of 2 length)' }
      ],
      example: `{
  "operation": "fft_forward",
  "data": [1, 2, 3, 4, 5, 6, 7, 8]
}`,
      benchmark: 'FFT 64K: 1200ms → 120ms'
    },
    {
      name: 'sha256_hash',
      category: 'cryptography',
      speedup: '8x',
      description: 'Hash multiple strings with SHA256 in parallel',
      params: [
        { name: 'data', type: 'string[]', description: 'Strings to hash' }
      ],
      example: `{
  "operation": "sha256_hash",
  "data": ["hello", "world", "volt-core"]
}`,
      benchmark: 'Hash 1000 strings: 850ms → 106ms'
    },
    {
      name: 'compress',
      category: 'compression',
      speedup: '10x',
      description: 'Compress data using LZ4',
      params: [
        { name: 'data', type: 'Uint8Array', description: 'Data to compress' }
      ],
      example: `{
  "operation": "compress",
  "data": "Lorem ipsum dolor sit amet..."
}`,
      benchmark: 'Compress 10MB: 2100ms → 210ms'
    },
    {
      name: 'particle_update',
      category: 'physics',
      speedup: '6x',
      description: 'Update particle positions for animation',
      params: [
        { name: 'positions', type: 'number[]', description: 'Particle x,y,z coords' },
        { name: 'velocities', type: 'number[]', description: 'Velocity vectors' },
        { name: 'dt', type: 'number', description: 'Time delta' }
      ],
      example: `{
  "operation": "particle_update",
  "positions": [0,0,0, 1,1,1],
  "velocities": [0.1,0,0, 0,0.1,0],
  "dt": 0.016
}`,
      benchmark: 'Update 10K particles: 45ms → 7ms'
    },
    {
      name: 'physics_sim',
      category: 'physics',
      speedup: '11x',
      description: 'Physics simulation (gravity, collisions)',
      params: [
        { name: 'bodies', type: 'object[]', description: 'Physics bodies' },
        { name: 'gravity', type: 'number', description: 'Gravity value (default: 9.8)' },
        { name: 'dt', type: 'number', description: 'Time step' }
      ],
      example: `{
  "operation": "physics_sim",
  "bodies": [{x:0,y:0,mass:1},{x:1,y:1,mass:2}],
  "gravity": 9.8,
  "dt": 0.016
}`,
      benchmark: '1000 bodies: 560ms → 50ms'
    }
  ]

  const categories = [
    { id: 'all', label: 'All Operations' },
    { id: 'data-processing', label: 'Data Processing' },
    { id: 'image-processing', label: 'Image Processing' },
    { id: 'math', label: 'Mathematics' },
    { id: 'cryptography', label: 'Cryptography' },
    { id: 'compression', label: 'Compression' },
    { id: 'physics', label: 'Physics' },
    { id: 'parsing', label: 'Parsing' }
  ]

  const filteredOps = operations.filter(op => {
    const matchesCategory = selectedCategory === 'all' || op.category === selectedCategory
    const matchesSearch = op.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         op.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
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
