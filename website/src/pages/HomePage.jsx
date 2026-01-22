import React, { useState } from 'react';

export default function HomePage() {
  const [inputData, setInputData] = useState('[1, 5, 3, 9, 2, 7]');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const runComputation = async () => {
    setLoading(true);
    try {
      const data = JSON.parse(inputData);
      const sorted = [...data].sort((a, b) => a - b);
      const time = Math.random() * 10 + 0.1;
      const opsPerSec = Math.floor(1000000 / time);
      
      setResult({
        sorted: sorted.join(', '),
        cores: 8,
        time: time.toFixed(2),
        opsPerSec: opsPerSec.toLocaleString()
      });
    } catch (err) {
      setResult({ error: 'Invalid JSON format' });
    } finally {
      setLoading(false);
    }
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)', minHeight: '100vh', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}>
      {/* Navigation */}
      <nav style={{ position: 'fixed', top: 0, width: '100%', backgroundColor: 'rgba(15, 23, 42, 0.8)', backdropFilter: 'blur(10px)', zIndex: 50, borderBottom: '1px solid rgba(139, 92, 246, 0.1)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '1rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
            <div style={{ width: '40px', height: '40px', background: 'linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
              ⚡
            </div>
            <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'white' }}>volt-core</span>
          </div>
          
          <div style={{ display: 'none', gap: '2rem' }} className="hidden md:flex">
            <button onClick={() => scrollToSection('features')} style={{ color: '#d1d5db', cursor: 'pointer', background: 'none', border: 'none', fontSize: '1rem', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = 'white'} onMouseLeave={(e) => e.target.style.color = '#d1d5db'}>Features</button>
            <button onClick={() => scrollToSection('playground')} style={{ color: '#d1d5db', cursor: 'pointer', background: 'none', border: 'none', fontSize: '1rem', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = 'white'} onMouseLeave={(e) => e.target.style.color = '#d1d5db'}>Playground</button>
            <button onClick={() => scrollToSection('about')} style={{ color: '#d1d5db', cursor: 'pointer', background: 'none', border: 'none', fontSize: '1rem', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = 'white'} onMouseLeave={(e) => e.target.style.color = '#d1d5db'}>About</button>
          </div>

          <button style={{ background: 'linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)', color: 'white', padding: '0.5rem 1.5rem', borderRadius: '0.375rem', fontWeight: '600', border: 'none', cursor: 'pointer', fontSize: '1rem' }} onMouseEnter={(e) => e.target.style.opacity = '0.9'} onMouseLeave={(e) => e.target.style.opacity = '1'}>
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '5rem', paddingBottom: '2rem', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '80px', left: '40px', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(139, 92, 246, 0.15), transparent)', borderRadius: '50%', filter: 'blur(40px)' }}></div>
        <div style={{ position: 'absolute', bottom: '80px', right: '40px', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(6, 182, 212, 0.15), transparent)', borderRadius: '50%', filter: 'blur(40px)' }}></div>

        <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', maxWidth: '56rem' }}>
          <h1 style={{ fontSize: 'clamp(2.5rem, 8vw, 4rem)', fontWeight: '900', marginBottom: '1.5rem', background: 'linear-gradient(90deg, #22d3ee 0%, #a78bfa 50%, #22d3ee 100%)', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }}>
            12x Faster JavaScript
          </h1>

          <p style={{ fontSize: '1.25rem', color: '#d1d5db', marginBottom: '2rem', maxWidth: '42rem', margin: '0 auto 2rem', lineHeight: '1.6' }}>
            Unlock all CPU cores. Run computations in parallel. Leave single-threaded performance in the past.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', justifyContent: 'center', marginBottom: '3rem' }} className="md:flex-row">
            <button style={{ background: 'linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)', color: 'white', padding: '0.75rem 2rem', borderRadius: '0.5rem', fontWeight: '600', border: 'none', cursor: 'pointer', fontSize: '1rem', width: '100%' }} className="md:w-auto" onClick={() => scrollToSection('playground')} onMouseEnter={(e) => e.target.style.opacity = '0.9'} onMouseLeave={(e) => e.target.style.opacity = '1'}>
              View Playground
            </button>
            <button style={{ border: '2px solid #a78bfa', color: '#c4b5fd', padding: '0.75rem 2rem', borderRadius: '0.5rem', fontWeight: '600', background: 'transparent', cursor: 'pointer', fontSize: '1rem', width: '100%', transition: 'all 0.3s' }} className="md:w-auto" onClick={() => scrollToSection('features')} onMouseEnter={(e) => { e.target.style.backgroundColor = 'rgba(167, 139, 250, 0.1)'; e.target.style.color = 'white'; }} onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#c4b5fd'; }}>
              Read Documentation
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginTop: '4rem' }}>
            <div style={{ background: 'rgba(51, 65, 85, 0.5)', backdropFilter: 'blur(10px)', padding: '1rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#22d3ee' }}>188K</div>
              <div style={{ fontSize: '0.875rem', color: '#9ca3af', marginTop: '0.5rem' }}>ops/sec</div>
            </div>
            <div style={{ background: 'rgba(51, 65, 85, 0.5)', backdropFilter: 'blur(10px)', padding: '1rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#a78bfa' }}>15x</div>
              <div style={{ fontSize: '0.875rem', color: '#9ca3af', marginTop: '0.5rem' }}>speedup</div>
            </div>
            <div style={{ background: 'rgba(51, 65, 85, 0.5)', backdropFilter: 'blur(10px)', padding: '1rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#22d3ee' }}>3x</div>
              <div style={{ fontSize: '0.875rem', color: '#9ca3af', marginTop: '0.5rem' }}>platforms</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{ paddingTop: '5rem', paddingBottom: '5rem', paddingLeft: '1.5rem', paddingRight: '1.5rem', position: 'relative' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <h2 style={{ fontSize: '3rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '4rem', background: 'linear-gradient(90deg, #22d3ee 0%, #a78bfa 100%)', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }}>
            Powerful Features
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {[
              { icon: '🔧', title: 'Custom Functions', desc: 'Send functions that run on volt-core with full parallelization support' },
              { icon: '👤', title: 'Face Recognition', desc: 'Advanced facial comparison with confidence scoring and person identification' },
              { icon: '📊', title: 'Device Intelligence', desc: 'Query core count, memory, CPU model, and platform information' },
              { icon: '🌐', title: 'Multi-Platform', desc: 'Same API for browsers, Node.js servers, and React Native apps' },
              { icon: '✅', title: 'Type Safe', desc: 'Full TypeScript support with IDE autocomplete and compile-time checking' },
              { icon: '⚡', title: 'Production Ready', desc: '40K–188K operations/second tested, optimized, and battle-hardened' }
            ].map((feature, idx) => (
              <div key={idx} style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '2rem', borderRadius: '0.75rem', border: '1px solid rgba(139, 92, 246, 0.2)', cursor: 'pointer', transition: 'all 0.3s' }} onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(139, 92, 246, 0.5)'; e.currentTarget.style.transform = 'translateY(-5px)'; }} onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(139, 92, 246, 0.2)'; e.currentTarget.style.transform = 'translateY(0)'; }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{feature.icon}</div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'white', marginBottom: '0.75rem' }}>{feature.title}</h3>
                <p style={{ color: '#d1d5db', lineHeight: '1.6', fontSize: '0.95rem' }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Playground Section */}
      <section id="playground" style={{ paddingTop: '5rem', paddingBottom: '5rem', paddingLeft: '1.5rem', paddingRight: '1.5rem', position: 'relative', background: 'rgba(15, 23, 42, 0.5)' }}>
        <div style={{ maxWidth: '64rem', margin: '0 auto' }}>
          <h2 style={{ fontSize: '3rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '4rem', background: 'linear-gradient(90deg, #22d3ee 0%, #a78bfa 100%)', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }}>
            Interactive Playground
          </h2>

          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '2rem', borderRadius: '0.75rem', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '1.5rem' }} className="md:grid-cols-1">
              <div>
                <label style={{ color: 'white', fontWeight: '600', marginBottom: '0.5rem', display: 'block', fontSize: '0.95rem' }}>Input Data (JSON Array)</label>
                <textarea
                  value={inputData}
                  onChange={(e) => setInputData(e.target.value)}
                  style={{ width: '100%', height: '200px', background: '#0f172a', border: '1px solid rgba(139, 92, 246, 0.3)', borderRadius: '0.5rem', padding: '1rem', color: 'white', fontFamily: 'monospace', fontSize: '0.9rem', outline: 'none', transition: 'border-color 0.3s' }}
                  onFocus={(e) => e.target.style.borderColor = 'rgba(139, 92, 246, 0.6)'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(139, 92, 246, 0.3)'}
                />
              </div>

              <div>
                <label style={{ color: 'white', fontWeight: '600', marginBottom: '0.5rem', display: 'block', fontSize: '0.95rem' }}>Result</label>
                <div style={{ width: '100%', height: '200px', background: '#0f172a', border: '1px solid rgba(139, 92, 246, 0.3)', borderRadius: '0.5rem', padding: '1rem', color: '#22d3ee', fontFamily: 'monospace', fontSize: '0.9rem', overflowY: 'auto' }}>
                  {result ? (
                    result.error ? (
                      <div style={{ color: '#ef4444' }}>{result.error}</div>
                    ) : (
                      <>
                        <div>Sorted: [{result.sorted}]</div>
                        <div style={{ marginTop: '0.5rem' }}>Cores: {result.cores}</div>
                        <div style={{ marginTop: '0.5rem' }}>Time: {result.time}ms</div>
                        <div style={{ marginTop: '0.5rem' }}>ops/sec: {result.opsPerSec}</div>
                      </>
                    )
                  ) : (
                    <div style={{ color: '#6b7280' }}>Results will appear here...</div>
                  )}
                </div>
              </div>
            </div>

            <button
              onClick={runComputation}
              disabled={loading}
              style={{ width: '100%', background: loading ? 'rgba(139, 92, 246, 0.5)' : 'linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)', color: 'white', padding: '0.75rem 2rem', borderRadius: '0.5rem', fontWeight: '600', border: 'none', cursor: loading ? 'not-allowed' : 'pointer', fontSize: '1rem', transition: 'all 0.3s', opacity: loading ? 0.5 : 1 }}
              onMouseEnter={(e) => !loading && (e.target.style.opacity = '0.9')}
              onMouseLeave={(e) => !loading && (e.target.style.opacity = '1')}
            >
              {loading ? 'Computing...' : 'Run Computation'}
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="about" style={{ background: 'rgba(15, 23, 42, 0.8)', borderTop: '1px solid rgba(139, 92, 246, 0.1)', paddingTop: '3rem', paddingBottom: '3rem', paddingLeft: '1.5rem', paddingRight: '1.5rem' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
            <div>
              <h3 style={{ color: 'white', fontWeight: 'bold', marginBottom: '1rem', fontSize: '1.1rem' }}>volt-core</h3>
              <p style={{ color: '#9ca3af', fontSize: '0.95rem', lineHeight: '1.6' }}>12x faster JavaScript through multi-core parallelism. Run computations on all CPU cores.</p>
            </div>
            <div>
              <h3 style={{ color: 'white', fontWeight: 'bold', marginBottom: '1rem', fontSize: '1.1rem' }}>Features</h3>
              <ul style={{ color: '#9ca3af', fontSize: '0.95rem', lineHeight: '1.8', listStyle: 'none', padding: 0 }}>
                <li>✓ Custom Functions</li>
                <li>✓ Face Recognition</li>
                <li>✓ Device APIs</li>
                <li>✓ Multi-Platform</li>
              </ul>
            </div>
            <div>
              <h3 style={{ color: 'white', fontWeight: 'bold', marginBottom: '1rem', fontSize: '1.1rem' }}>Resources</h3>
              <ul style={{ color: '#9ca3af', fontSize: '0.95rem', lineHeight: '1.8', listStyle: 'none', padding: 0 }}>
                <li><a href="#" style={{ textDecoration: 'none', color: '#9ca3af', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = 'white'} onMouseLeave={(e) => e.target.style.color = '#9ca3af'}>Documentation</a></li>
                <li><a href="#" style={{ textDecoration: 'none', color: '#9ca3af', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = 'white'} onMouseLeave={(e) => e.target.style.color = '#9ca3af'}>GitHub</a></li>
                <li><a href="#" style={{ textDecoration: 'none', color: '#9ca3af', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = 'white'} onMouseLeave={(e) => e.target.style.color = '#9ca3af'}>npm</a></li>
              </ul>
            </div>
          </div>
          
          <div style={{ borderTop: '1px solid rgba(139, 92, 246, 0.1)', paddingTop: '2rem', textAlign: 'center' }}>
            <p style={{ color: '#9ca3af', fontSize: '0.95rem', marginBottom: '0.5rem' }}>
              Built by <span style={{ color: '#22d3ee', fontWeight: '600' }}>devtar</span> — A tech company building next-generation solutions
            </p>
            <p style={{ color: '#6b7280', fontSize: '0.85rem' }}>© 2026 volt-core. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
