import React from 'react';
import DocLayout from '../components/DocLayout';

export default function InstallPage() {
  return (
    <DocLayout currentPage="install">
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'white', marginBottom: '1rem' }}>Installation Guide</h1>
        <p style={{ color: '#d1d5db', fontSize: '1.1rem', marginBottom: '3rem', lineHeight: '1.6' }}>
          Get started with volt-core in minutes. Choose your platform and follow the installation steps.
        </p>

        {/* Node.js / npm */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem' }}>📦 Node.js / npm</h2>
          
          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)', marginBottom: '1.5rem' }}>
            <p style={{ color: '#d1d5db', marginBottom: '1rem', fontSize: '0.95rem' }}>Install the volt-core package from npm:</p>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto', marginBottom: '1rem' }}>npm install @volt-core/node</pre>
            
            <p style={{ color: '#d1d5db', marginBottom: '1rem', fontSize: '0.95rem' }}>Or with yarn:</p>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto' }}>yarn add @volt-core/node</pre>
          </div>

          <h3 style={{ fontSize: '1.3rem', fontWeight: '600', color: 'white', marginBottom: '0.75rem' }}>Basic Usage</h3>
          <pre style={{ background: '#0f172a', padding: '1.5rem', borderRadius: '0.5rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
{`const Volt = require('@volt-core/node');

// Initialize with worker pool size
const cores = Volt.getNumberOfCores();
console.log(\`Using \${cores} cores\`);

// Get device information
const info = Volt.getDeviceInfo();
console.log('Device:', info);

// Run a computation
const data = [5, 2, 8, 1, 9, 3];
const sorted = await Volt.compute({
  operation: 'sort_parallel',
  data: data
});

console.log('Sorted:', sorted);`}
          </pre>
        </section>

        {/* Browser / WebAssembly */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem' }}>🌐 Browser / WebAssembly</h2>
          
          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)', marginBottom: '1.5rem' }}>
            <p style={{ color: '#d1d5db', marginBottom: '1rem', fontSize: '0.95rem' }}>Install the web version:</p>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto' }}>npm install volt-core</pre>
          </div>

          <h3 style={{ fontSize: '1.3rem', fontWeight: '600', color: 'white', marginBottom: '0.75rem' }}>Browser Usage</h3>
          <pre style={{ background: '#0f172a', padding: '1.5rem', borderRadius: '0.5rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
{`import { getNumberOfCores, getDeviceInfo, compareFaces } from 'volt-core';

// Get available cores in browser
const cores = getNumberOfCores();
console.log(\`Browser cores: \${cores}\`);

// Get device information
const info = getDeviceInfo();
console.log('Device:', info);

// Perform face recognition
const result = await compareFaces(refImageData, capImageData);
console.log('Match:', result);`}
          </pre>
        </section>

        {/* React Native */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem' }}>📱 React Native</h2>
          
          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)', marginBottom: '1.5rem' }}>
            <p style={{ color: '#d1d5db', marginBottom: '1rem', fontSize: '0.95rem' }}>Install the React Native version:</p>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto' }}>npm install @volt-core/react-native</pre>
          </div>

          <h3 style={{ fontSize: '1.3rem', fontWeight: '600', color: 'white', marginBottom: '0.75rem' }}>React Native Usage</h3>
          <pre style={{ background: '#0f172a', padding: '1.5rem', borderRadius: '0.5rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
{`import { getNumberOfCores, getDeviceInfo } from '@volt-core/react-native';

// Use in React Native components
export default function App() {
  const cores = getNumberOfCores();
  const info = getDeviceInfo();

  return (
    <View>
      <Text>Available Cores: {cores}</Text>
      <Text>Platform: {info.platform}</Text>
      <Text>Memory: {info.available_memory_mb}MB</Text>
    </View>
  );
}`}
          </pre>
        </section>

        {/* Requirements */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem' }}>✅ Requirements</h2>
          
          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
            <ul style={{ listStyle: 'none', padding: 0, color: '#d1d5db', fontSize: '0.95rem' }}>
              <li style={{ marginBottom: '0.75rem' }}>✓ Node.js 14.0.0 or higher</li>
              <li style={{ marginBottom: '0.75rem' }}>✓ npm 6.0.0 or higher</li>
              <li style={{ marginBottom: '0.75rem' }}>✓ For browsers: Modern ES6 support</li>
              <li style={{ marginBottom: '0.75rem' }}>✓ For React Native: React Native 0.60+</li>
              <li>✓ Multi-core CPU support</li>
            </ul>
          </div>
        </section>

        {/* Verification */}
        <section>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem' }}>🔍 Verify Installation</h2>
          
          <p style={{ color: '#d1d5db', marginBottom: '1rem', fontSize: '0.95rem' }}>Test your installation with this quick verification:</p>
          <pre style={{ background: '#0f172a', padding: '1.5rem', borderRadius: '0.5rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
{`const Volt = require('@volt-core/node');

// Should print your system's core count
console.log('Cores:', Volt.getNumberOfCores());

// Should show device details
console.log('Info:', Volt.getDeviceInfo());`}
          </pre>

          <p style={{ color: '#a78bfa', marginTop: '1rem', fontSize: '0.95rem', padding: '1rem', background: 'rgba(139, 92, 246, 0.1)', borderLeft: '3px solid #8b5cf6', borderRadius: '0.375rem' }}>
            If you see your core count and device info, installation is successful! 🎉
          </p>
        </section>
      </div>
    </DocLayout>
  );
}
