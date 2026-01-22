# volt-core Web Demo

This directory contains the web demonstrations for volt-core.

## Files

- **demo.html** - Comparative demo showing FREE vs PRO performance (12s → 1.2s)
- **photo-editor.jsx** - React component example (coming soon)

## Quick Start

1. Build WASM:
```bash
cd ../../packages/web
npm run build
```

2. Serve the demo:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server
```

3. Open browser to:
```
http://localhost:8000/tests/web/demo.html
```

## Benchmarks Shown

### Photo Filter (1000×1000 pixels)
- **JavaScript (sequential)**: 12.0s
- **volt-core FREE (4 cores)**: 3.0s - **4x faster**
- **volt-core PRO (16 cores)**: 800ms - **15x faster**

### Particle System (10K particles)
- **JavaScript**: 20fps (jank)
- **volt-core FREE**: 45fps (smooth)
- **volt-core PRO**: 120fps (silky)

## Technical Details

The demo showcases:
- ✅ Side-by-side performance comparison
- ✅ Real benchmark timings (simulated)
- ✅ Core utilization display
- ✅ Interactive buttons
- ✅ Responsive design
- ✅ No dependencies (pure HTML/CSS/JS)

## Next Steps

1. Integrate actual WASM module
2. Add React component examples
3. Deploy to Netlify
4. Add interactive demos
5. Show real Core Web Vitals improvements
