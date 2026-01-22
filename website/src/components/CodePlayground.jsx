import React, { useState } from 'react';

export default function CodePlayground({ initialCode = '', examples = [] }) {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const runCode = async () => {
    setLoading(true);
    setError('');
    setOutput('');
    
    try {
      // Create a safe execution environment
      const consoleOutput = [];
      const customConsole = {
        log: (...args) => consoleOutput.push(args.map(arg => 
          typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
        ).join(' ')),
        error: (...args) => consoleOutput.push('ERROR: ' + args.join(' ')),
      };

      // Execute the code with mock Volt API
      const mockVolt = {
        getNumberOfCores: () => 8,
        getDeviceInfo: () => ({
          physical_cores: 4,
          logical_cores: 8,
          available_memory_mb: 16384,
          cpu_model: 'Intel Core i7',
          platform: 'linux'
        }),
        compareFaces: (ref, cap, name) => ({
          ref: { name: name || 'Reference', gender: 'Male', confidence: 0.95 },
          main: { name: 'Captured', gender: 'Male', confidence: 0.92 },
          lookAlike: '92%'
        }),
        customFunction: (data, operation) => {
          if (operation === 'map') return data.map(x => x * 2);
          if (operation === 'filter') return data.filter(x => x > 5);
          if (operation === 'reduce') return data.reduce((a, b) => a + b, 0);
          return data;
        }
      };

      // Execute in function scope to prevent global pollution
      const asyncFunc = new Function('Volt', 'console', `
        return (async () => {
          ${code}
        })()
      `);

      await asyncFunc(mockVolt, customConsole);
      setOutput(consoleOutput.join('\n') || 'Code executed successfully');
    } catch (err) {
      setError(err.message || 'Error executing code');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.75rem', border: '1px solid rgba(139, 92, 246, 0.2)', marginTop: '2rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1rem' }} className="md:grid-cols-1">
        {/* Code Editor */}
        <div>
          <label style={{ color: 'white', fontWeight: '600', marginBottom: '0.5rem', display: 'block', fontSize: '0.95rem' }}>Code Editor</label>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            style={{ width: '100%', height: '300px', background: '#0f172a', border: '1px solid rgba(139, 92, 246, 0.3)', borderRadius: '0.5rem', padding: '1rem', color: '#22d3ee', fontFamily: 'monospace', fontSize: '0.85rem', outline: 'none', transition: 'border-color 0.3s', resize: 'vertical' }}
            onFocus={(e) => e.target.style.borderColor = 'rgba(139, 92, 246, 0.6)'}
            onBlur={(e) => e.target.style.borderColor = 'rgba(139, 92, 246, 0.3)'}
            spellCheck="false"
          />
        </div>

        {/* Output */}
        <div>
          <label style={{ color: 'white', fontWeight: '600', marginBottom: '0.5rem', display: 'block', fontSize: '0.95rem' }}>Output</label>
          <div style={{ width: '100%', height: '300px', background: '#0f172a', border: '1px solid rgba(139, 92, 246, 0.3)', borderRadius: '0.5rem', padding: '1rem', fontFamily: 'monospace', fontSize: '0.85rem', overflowY: 'auto', color: error ? '#ef4444' : '#22d3ee' }}>
            {error ? (
              <div><span style={{ color: '#ef4444', fontWeight: 'bold' }}>Error:</span> {error}</div>
            ) : output ? (
              <pre style={{ margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{output}</pre>
            ) : (
              <div style={{ color: '#6b7280' }}>Output will appear here...</div>
            )}
          </div>
        </div>
      </div>

      {/* Examples Dropdown */}
      {examples.length > 0 && (
        <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span style={{ color: '#9ca3af', alignSelf: 'center', fontSize: '0.9rem' }}>Quick Examples:</span>
          {examples.map((example, idx) => (
            <button
              key={idx}
              onClick={() => setCode(example.code)}
              style={{ background: 'rgba(139, 92, 246, 0.2)', border: '1px solid rgba(139, 92, 246, 0.3)', color: '#c4b5fd', padding: '0.25rem 0.75rem', borderRadius: '0.375rem', cursor: 'pointer', fontSize: '0.85rem', transition: 'all 0.3s' }}
              onMouseEnter={(e) => { e.target.style.backgroundColor = 'rgba(139, 92, 246, 0.3)'; e.target.style.borderColor = 'rgba(139, 92, 246, 0.5)'; }}
              onMouseLeave={(e) => { e.target.style.backgroundColor = 'rgba(139, 92, 246, 0.2)'; e.target.style.borderColor = 'rgba(139, 92, 246, 0.3)'; }}
            >
              {example.name}
            </button>
          ))}
        </div>
      )}

      {/* Run Button */}
      <button
        onClick={runCode}
        disabled={loading}
        style={{ width: '100%', background: loading ? 'rgba(139, 92, 246, 0.5)' : 'linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)', color: 'white', padding: '0.75rem 1.5rem', borderRadius: '0.5rem', fontWeight: '600', border: 'none', cursor: loading ? 'not-allowed' : 'pointer', fontSize: '1rem', transition: 'all 0.3s', opacity: loading ? 0.5 : 1 }}
        onMouseEnter={(e) => !loading && (e.target.style.opacity = '0.9')}
        onMouseLeave={(e) => !loading && (e.target.style.opacity = '1')}
      >
        {loading ? 'Running...' : 'Run Code'}
      </button>
    </div>
  );
}
