import React from 'react';
import DocLayout from '../components/DocLayout';
import CodePlayground from '../components/CodePlayground';

export default function FaceRecognitionPage() {
  const examples = [
    {
      name: 'Basic Comparison',
      code: `// Compare two faces
const referenceImage = [/* face data */];
const capturedImage = [/* face data */];

const result = Volt.compareFaces(referenceImage, capturedImage, 'John Doe');
console.log('Match:', result.lookAlike);
console.log('Confidence:', result.main.confidence);`
    },
    {
      name: 'Identity Verification',
      code: `// Verify identity with threshold
const reference = [/* reference face */];
const captured = [/* captured face */];

const result = Volt.compareFaces(reference, captured, 'User');
const isVerified = parseFloat(result.lookAlike) > 85;

if (isVerified) {
  console.log('✓ Identity verified');
} else {
  console.log('✗ Identity not recognized');
}`
    },
    {
      name: 'Batch Processing',
      code: `// Process multiple faces
const faces = [
  [/* face1 */],
  [/* face2 */],
  [/* face3 */]
];

const reference = [/* reference face */];

for (let face of faces) {
  const result = Volt.compareFaces(reference, face);
  console.log('Person:', result.ref.name, 'Match:', result.lookAlike);
}`
    }
  ];

  return (
    <DocLayout currentPage="face-recognition">
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem' }}>Face Recognition</h1>
        <p style={{ color: '#9ca3af', fontSize: '0.95rem', marginBottom: '3rem' }}>Advanced facial recognition and comparison with confidence scoring</p>

        {/* Overview */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem' }}>Overview</h2>
          <p style={{ color: '#d1d5db', marginBottom: '1rem', lineHeight: '1.6' }}>
            The Face Recognition engine provides powerful facial comparison and identification capabilities. Extract person information, compare faces with high accuracy, and get confidence scores for identity verification.
          </p>
          <p style={{ color: '#d1d5db', lineHeight: '1.6' }}>
            Perfect for security systems, user authentication, identity verification, and facial analysis applications.
          </p>
        </section>

        {/* Core Features */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem' }}>Core Features</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
            <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#22d3ee', marginBottom: '0.75rem' }}>👤 Face Comparison</h3>
              <p style={{ color: '#d1d5db', fontSize: '0.9rem', lineHeight: '1.5' }}>Compare two faces and get similarity percentage and confidence scores.</p>
            </div>

            <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#22d3ee', marginBottom: '0.75rem' }}>🎯 Person Detection</h3>
              <p style={{ color: '#d1d5db', fontSize: '0.9rem', lineHeight: '1.5' }}>Extract person information: name, gender, age range, and facial features.</p>
            </div>

            <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#22d3ee', marginBottom: '0.75rem' }}>📊 Confidence Scoring</h3>
              <p style={{ color: '#d1d5db', fontSize: '0.9rem', lineHeight: '1.5' }}>Get detailed confidence metrics for reliability assessment.</p>
            </div>
          </div>
        </section>

        {/* API Reference */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem' }}>API Reference</h2>
          
          {/* compareFaces */}
          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)', marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '600', color: 'white', marginBottom: '0.75rem', fontFamily: 'monospace' }}>compareFaces(reference, captured, name?)</h3>
            <p style={{ color: '#d1d5db', marginBottom: '1rem', fontSize: '0.95rem' }}>Compare two face images and get similarity score.</p>
            
            <p style={{ color: '#a78bfa', fontSize: '0.9rem', fontWeight: '600', marginBottom: '0.5rem' }}>Parameters:</p>
            <ul style={{ listStyle: 'none', padding: '0 0 0 1rem', marginBottom: '1rem', color: '#d1d5db', fontSize: '0.9rem' }}>
              <li>• <code style={{ color: '#22d3ee' }}>reference</code> (Array&lt;number&gt;) - Reference face image data</li>
              <li>• <code style={{ color: '#22d3ee' }}>captured</code> (Array&lt;number&gt;) - Face to compare</li>
              <li>• <code style={{ color: '#22d3ee' }}>name?</code> (string) - Optional person name</li>
            </ul>

            <p style={{ color: '#a78bfa', fontSize: '0.9rem', fontWeight: '600', marginBottom: '0.5rem' }}>Returns:</p>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto', fontSize: '0.85rem' }}>
{`{
  ref: {
    name: string,
    gender: "Male" | "Female",
    confidence: number
  },
  main: {
    name: string,
    gender: "Male" | "Female",
    confidence: number
  },
  lookAlike: string // "92%"
}`}
            </pre>
          </div>

          {/* extractPersonInfo */}
          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '600', color: 'white', marginBottom: '0.75rem', fontFamily: 'monospace' }}>extractPersonInfo(imageData, name?)</h3>
            <p style={{ color: '#d1d5db', marginBottom: '1rem', fontSize: '0.95rem' }}>Extract detailed information about a person from their face image.</p>
            
            <p style={{ color: '#a78bfa', fontSize: '0.9rem', fontWeight: '600', marginBottom: '0.5rem' }}>Returns:</p>
            <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '0.375rem', color: '#22d3ee', fontFamily: 'monospace', overflow: 'auto', fontSize: '0.85rem' }}>
{`{
  name: string,
  gender: "Male" | "Female",
  age_range: "18-25" | "25-35" | "35-50" | "50+",
  features: string[],
  confidence: number
}`}
            </pre>
          </div>
        </section>

        {/* Use Cases */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem' }}>Use Cases</h2>
          
          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#22d3ee', marginBottom: '0.75rem' }}>🔐 Identity Verification</h3>
            <p style={{ color: '#d1d5db', fontSize: '0.9rem', lineHeight: '1.6' }}>Verify user identity in banking, finance, and high-security applications with confidence scoring and real-time processing.</p>
          </div>

          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#22d3ee', marginBottom: '0.75rem' }}>🎫 Access Control</h3>
            <p style={{ color: '#d1d5db', fontSize: '0.9rem', lineHeight: '1.6' }}>Control physical or digital access using facial recognition with multi-core parallel processing for fast decisions.</p>
          </div>

          <div style={{ background: 'rgba(51, 65, 85, 0.4)', backdropFilter: 'blur(10px)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#22d3ee', marginBottom: '0.75rem' }}>📸 Photo Organization</h3>
            <p style={{ color: '#d1d5db', fontSize: '0.9rem', lineHeight: '1.6' }}>Automatically organize photos by person, detect duplicates, and tag people in bulk operations.</p>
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

        {/* Best Practices */}
        <section>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem' }}>✅ Best Practices</h2>
          <ul style={{ listStyle: 'none', padding: 0, color: '#d1d5db' }}>
            <li style={{ marginBottom: '0.75rem', padding: '0.75rem', background: 'rgba(51, 65, 85, 0.3)', borderLeft: '3px solid #06b6d4', borderRadius: '0.25rem' }}>✓ Use confidence scores above 85% for critical applications</li>
            <li style={{ marginBottom: '0.75rem', padding: '0.75rem', background: 'rgba(51, 65, 85, 0.3)', borderLeft: '3px solid #06b6d4', borderRadius: '0.25rem' }}>✓ Always validate image quality before processing</li>
            <li style={{ marginBottom: '0.75rem', padding: '0.75rem', background: 'rgba(51, 65, 85, 0.3)', borderLeft: '3px solid #06b6d4', borderRadius: '0.25rem' }}>✓ Cache face embeddings for batch processing</li>
            <li style={{ padding: '0.75rem', background: 'rgba(51, 65, 85, 0.3)', borderLeft: '3px solid #06b6d4', borderRadius: '0.25rem' }}>✓ Test with diverse face datasets for robustness</li>
          </ul>
        </section>
      </div>
    </DocLayout>
  );
}
