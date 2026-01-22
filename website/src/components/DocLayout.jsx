import React, { useState } from 'react';

export default function DocLayout({ children, currentPage = 'guide' }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navItems = [
    { id: 'guide', label: 'Getting Started', path: '/docs' },
    { id: 'install', label: 'Installation', path: '/docs/install' },
    { id: 'custom-functions', label: 'Custom Functions', path: '/docs/custom-functions' },
    { id: 'face-recognition', label: 'Face Recognition', path: '/docs/face-recognition' },
    { id: 'device-apis', label: 'Device APIs', path: '/docs/device-apis' },
    { id: 'api-reference', label: 'API Reference', path: '/docs/api-reference' },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: sidebarOpen ? '250px 1fr' : '0px 1fr', minHeight: '100vh', background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)' }} className="md:grid-cols-1">
      {/* Sidebar */}
      <aside style={{ background: 'rgba(15, 23, 42, 0.8)', borderRight: '1px solid rgba(139, 92, 246, 0.1)', padding: '2rem 0', position: sidebarOpen ? 'static' : 'fixed', left: 0, top: 0, width: '250px', height: '100vh', overflowY: 'auto', display: sidebarOpen ? 'block' : 'none', zIndex: 40 }}>
        <div style={{ padding: '0 1.5rem', marginBottom: '2rem' }}>
          <h3 style={{ color: 'white', fontWeight: 'bold', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#9ca3af', marginBottom: '1rem' }}>Documentation</h3>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.path}
                style={{ padding: '0.75rem 1rem', borderRadius: '0.375rem', textDecoration: 'none', color: currentPage === item.id ? 'white' : '#d1d5db', background: currentPage === item.id ? 'rgba(139, 92, 246, 0.2)' : 'transparent', borderLeft: currentPage === item.id ? '3px solid #06b6d4' : '3px solid transparent', transition: 'all 0.3s', paddingLeft: currentPage === item.id ? 'calc(1rem - 3px)' : '1rem', fontSize: '0.95rem', fontWeight: currentPage === item.id ? '600' : '400' }}
                onMouseEnter={(e) => { if (currentPage !== item.id) { e.target.style.backgroundColor = 'rgba(139, 92, 246, 0.1)'; e.target.style.color = 'white'; } }}
                onMouseLeave={(e) => { if (currentPage !== item.id) { e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#d1d5db'; } }}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div style={{ padding: '0 1.5rem', borderTop: '1px solid rgba(139, 92, 246, 0.1)', paddingTop: '1.5rem', marginTop: '2rem' }}>
          <h3 style={{ color: '#9ca3af', fontWeight: 'bold', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>Resources</h3>
          <ul style={{ listStyle: 'none', padding: 0, color: '#d1d5db', fontSize: '0.9rem' }}>
            <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ color: '#d1d5db', textDecoration: 'none', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = '#22d3ee'} onMouseLeave={(e) => e.target.style.color = '#d1d5db'}>GitHub</a></li>
            <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ color: '#d1d5db', textDecoration: 'none', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = '#22d3ee'} onMouseLeave={(e) => e.target.style.color = '#d1d5db'}>npm Package</a></li>
            <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ color: '#d1d5db', textDecoration: 'none', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = '#22d3ee'} onMouseLeave={(e) => e.target.style.color = '#d1d5db'}>Issues</a></li>
            <li><a href="#" style={{ color: '#d1d5db', textDecoration: 'none', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = '#22d3ee'} onMouseLeave={(e) => e.target.style.color = '#d1d5db'}>Discussions</a></li>
          </ul>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ padding: '2rem', paddingTop: '5rem', maxWidth: '100%', overflowX: 'hidden' }}>
        {/* Mobile Toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          style={{ position: 'fixed', top: '1rem', left: '1rem', background: 'linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.375rem', cursor: 'pointer', zIndex: 50, display: 'none' }}
          className="md:block"
        >
          {sidebarOpen ? '✕' : '☰'}
        </button>
        
        {children}
      </main>
    </div>
  );
}
