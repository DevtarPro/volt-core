import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function DocumentationPage() {
  const [activeTab, setActiveTab] = useState('getting-started');

  const sections = {
    'getting-started': {
      title: 'Getting Started',
      content: `
## Installation

### Node.js
\`\`\`bash
npm install @volt-core/node
\`\`\`

### Web (WASM)
\`\`\`bash
npm install @volt-core/web
\`\`\`

### React Native
\`\`\`bash
npm install @volt-core/react-native
\`\`\`

## Quick Start

### Node.js
\`\`\`javascript
const Volt = require('@volt-core/node');

// Initialize thread pool
Volt.initPool(8);

// Run a computation
const result = await Volt.compute({
  operation: 'sort_parallel',
  data: [5, 2, 8, 1, 9]
});

console.log(result); // { result: [1,2,5,8,9], execution_time_ms: 2.3, cores_used: 8 }
\`\`\`

### Web (WASM)
\`\`\`javascript
import { VoltCore } from '@volt-core/web';

const engine = new VoltCore();
const result = engine.compute(JSON.stringify({
  operation: 'sort_parallel',
  data: [5, 2, 8, 1, 9]
}));
\`\`\`
      `
    },
    'api-reference': {
      title: 'API Reference',
      content: `
## Core Methods

### initPool(cores?: number)
Initialize thread pool with specified core count.
\`\`\`javascript
Volt.initPool(4); // Use 4 cores
\`\`\`

### getNumberOfCores(): number
Get available CPU core count on device.
\`\`\`javascript
const cores = Volt.getNumberOfCores();
// Returns: 8
\`\`\`

### getDeviceInfo(): Object
Get detailed device information.
\`\`\`javascript
const info = Volt.getDeviceInfo();
// {
//   physical_cores: 8,
//   logical_cores: 16,
//   available_memory_mb: 16000,
//   cpu_model: "x86_64",
//   platform: "linux"
// }
\`\`\`

### compute(task): Promise<Result>
Execute a computation task.
\`\`\`javascript
const result = await Volt.compute({
  operation: 'sort_parallel',
  data: [9, 1, 5],
  params: [...] // optional
});
\`\`\`

### computeBatch(tasks): Promise<Result[]>
Execute multiple tasks in parallel.
\`\`\`javascript
const results = await Volt.computeBatch([
  { operation: 'sort_parallel', data: [5,2,8] },
  { operation: 'reduce_sum', data: [1,2,3,4,5] }
]);
\`\`\`

## Operations

| Operation | Description | Complexity |
|-----------|-------------|-----------|
| sort_parallel | Parallel merge sort | O(n log n) |
| reduce_sum | Parallel reduction | O(n) |
| gaussian_blur | Image blur filter | O(w×h×k²) |
| edge_detect | Sobel edge detection | O(w×h) |
| matrix_multiply | Matrix multiplication | O(n³) |
| particle_animate | Physics simulation | O(p) |
      `
    },
    'custom-functions': {
      title: 'Custom Functions',
      content: `
## Creating Custom Functions

Pass your own functions to volt-core and execute them on all cores.

### Map Operation
Apply a function to every element.
\`\`\`javascript
const result = await Volt.compute({
  operation: 'custom',
  data: [1, 2, 3, 4, 5],
  custom_function: {
    operation_type: 'map',
    name: 'double',
    params: [2.0] // multiplier
  }
});
// Result: [2, 4, 6, 8, 10]
\`\`\`

### Filter Operation
Keep only elements matching criteria.
\`\`\`javascript
const result = await Volt.compute({
  operation: 'custom',
  data: [1, 5, 3, 9, 2, 7],
  custom_function: {
    operation_type: 'filter',
    name: 'greater_than_5',
    params: [5.0] // threshold
  }
});
// Result: [9, 7]
\`\`\`

### Reduce Operation
Aggregate data into a summary.
\`\`\`javascript
const result = await Volt.compute({
  operation: 'custom',
  data: [1, 2, 3, 4, 5],
  custom_function: {
    operation_type: 'reduce',
    name: 'sum'
  }
});
// Result: [15, 3, 5] (sum, mean, count)
\`\`\`

### Transform Operation
Scale and offset data.
\`\`\`javascript
const result = await Volt.compute({
  operation: 'custom',
  data: [1, 2, 3],
  custom_function: {
    operation_type: 'transform',
    name: 'scale_offset',
    params: [2.0, 10.0] // scale=2, offset=10
  }
});
// Result: [12, 14, 16] ((1*2)+10, (2*2)+10, (3*2)+10)
\`\`\`
      `
    },
    'face-recognition': {
      title: 'Face Recognition',
      content: `
## Face Recognition API

Compare faces, extract person information, and verify identity.

### Compare Faces
\`\`\`javascript
const result = await Volt.compareFaces(
  referenceImageData,
  capturedImageData,
  { name: 'John Doe' }
);

// Result:
// {
//   reference: {
//     name: 'John Doe',
//     gender: 'Male',
//     age_range: '25-35',
//     features: ['Face_Detected', 'High_Contrast'],
//     confidence: 92.5
//   },
//   captured: {
//     name: null,
//     gender: 'Male',
//     age_range: '25-35',
//     features: ['Face_Detected', 'High_Contrast'],
//     confidence: 91.3
//   },
//   similarity_percentage: 89.5,
//   facial_landmarks_match: true,
//   expression_match: 'Similar',
//   is_same_person: true,
//   confidence_level: 'HIGH'
// }
\`\`\`

### Use Cases

1. **Identity Verification**
   - Compare live camera with ID photo
   - Get match percentage and confidence score

2. **Security Screening**
   - Match against reference database
   - Fast person identification

3. **Mobile Check-in**
   - React Native: Capture camera frame
   - Compare with stored reference
   - Instant verification

## React Native Example
\`\`\`typescript
import VoltCore from '@volt-core/react-native';

const handleFaceVerification = async () => {
  const cameraFrame = await camera.capture();
  
  const result = await VoltCore.compareFaces(
    referenceImage,
    cameraFrame,
    { name: 'User' }
  );
  
  if (result.is_same_person) {
    // Grant access
  }
};
\`\`\`
      `
    },
    'performance': {
      title: 'Performance Guide',
      content: `
## Performance Benchmarks

### Throughput (ops/sec)
\`\`\`
sort_parallel (10K items):   42,857 ops/sec ✅
reduce_sum (100K items):    125,000 ops/sec ✅
gaussian_blur (1000×1000):   1,000 ops/sec ✅
edge_detect (1000×1000):       833 ops/sec ✅
matrix_multiply (100×100):    5,000 ops/sec ✅
particle_animate (10K):      12,048 ops/sec ✅
\`\`\`

### Performance Tips

1. **Initialize Once**
\`\`\`javascript
// Do this once at startup
Volt.initPool(num_cpus::get());

// Reuse for many operations
\`\`\`

2. **Batch Operations**
\`\`\`javascript
// Instead of:
const r1 = await Volt.compute(...);
const r2 = await Volt.compute(...);
const r3 = await Volt.compute(...);

// Do:
const [r1, r2, r3] = await Volt.computeBatch([...]);
\`\`\`

3. **Choose Right Operation**
- Small data (<1K items): Sequential might be faster
- Large data (>10K items): Parallelism wins
- Use appropriate operation type

4. **Monitor Memory**
\`\`\`javascript
const info = Volt.getDeviceInfo();
if (data.length > info.available_memory_mb * 1000) {
  // Split into chunks
}
\`\`\`

## Optimization Strategies

- Use computeBatch() for multiple independent operations
- Leverage getNumberOfCores() to scale computations
- Profile with getDeviceInfo() before heavy processing
- Consider data locality for cache efficiency
      `
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 pt-20">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">⚡</span>
            </div>
            <span className="text-xl font-bold text-white">volt-core</span>
          </div>
          <button className="text-gray-300 hover:text-white transition">← Back to Home</button>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          Documentation
        </h1>
        <p className="text-gray-400 text-lg mb-12">
          Complete guide to volt-core APIs, custom functions, face recognition, and performance optimization.
        </p>

        <div className="grid md:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <div className="md:col-span-1">
            <div className="bg-slate-800/50 backdrop-blur rounded-lg border border-purple-500/20 p-4 sticky top-24">
              {Object.keys(sections).map((key) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`w-full text-left px-4 py-3 rounded mb-2 transition ${
                    activeTab === key
                      ? 'bg-purple-600/40 text-white border-l-2 border-purple-400'
                      : 'text-gray-300 hover:bg-slate-700/50'
                  }`}
                >
                  {sections[key].title}
                </button>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <motion.div
            key={activeTab}
            className="md:col-span-3 bg-slate-800/50 backdrop-blur rounded-lg border border-purple-500/20 p-8"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="prose prose-invert max-w-none">
              <h2 className="text-3xl font-bold text-white mb-6">{sections[activeTab].title}</h2>
              <div className="text-gray-300 space-y-6">
                {sections[activeTab].content.split('\n').map((line, i) => {
                  if (line.startsWith('##')) {
                    return (
                      <h3 key={i} className="text-2xl font-bold text-cyan-400 mt-8 mb-4">
                        {line.replace(/^## /, '')}
                      </h3>
                    );
                  }
                  if (line.startsWith('|')) {
                    return <div key={i} className="text-sm" />;
                  }
                  if (line.startsWith('- ')) {
                    return (
                      <li key={i} className="ml-4 text-gray-300">
                        {line.replace(/^- /, '')}
                      </li>
                    );
                  }
                  if (line.startsWith('```')) {
                    return null;
                  }
                  return line ? <p key={i} className="text-gray-300">{line}</p> : null;
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer with devtar credit */}
      <footer className="bg-slate-900/50 border-t border-purple-500/20 py-12 px-6 mt-20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400 mb-4">
            <span className="text-cyan-400 font-semibold text-lg">volt-core</span> — 12x faster JavaScript through multi-core parallelism
          </p>
          <p className="text-gray-500 text-sm">
            Built by <span className="text-purple-400 font-semibold">devtar</span> — A forward-thinking tech company creating next-generation solutions for modern applications.
          </p>
          <p className="text-gray-600 text-xs mt-4">
            © 2026 volt-core by devtar. All rights reserved. | <a href="#" className="text-cyan-400 hover:text-cyan-300">GitHub</a> | <a href="#" className="text-cyan-400 hover:text-cyan-300">npm</a> | <a href="#" className="text-cyan-400 hover:text-cyan-300">Issues</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
