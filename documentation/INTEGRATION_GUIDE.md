# VOLT-CORE INTEGRATION GUIDE

## Getting Started with Enhanced Features

Complete walkthrough for integrating custom functions, face recognition, and device APIs.

---

## 1. Installation

### Node.js

```bash
npm install @volt-core/node
```

### Web (WASM)

```bash
npm install @volt-core/web
```

### React Native

```bash
npm install @volt-core/react-native
```

---

## 2. Basic Setup

### Node.js

```javascript
const Volt = require('@volt-core/node');

// Initialize with optimal core count
const cores = Volt.getNumberOfCores();
Volt.initPool(cores);

console.log(`Volt-Core initialized with ${cores} cores`);
```

### Web (React)

```javascript
import VoltCore from '@volt-core/web';

useEffect(() => {
  // Initialize once on component mount
  const info = VoltCore.getDeviceInfo();
  VoltCore.initPool(info.logical_cores);
}, []);
```

### React Native

```typescript
import VoltCore from '@volt-core/react-native';

useEffect(() => {
  // Mobile: Use fewer cores for battery efficiency
  const info = VoltCore.getDeviceInfo();
  const cores = Math.min(info.logical_cores, 4);
  VoltCore.initPool(cores);
}, []);
```

---

## 3. Custom Function Examples

### Example 1: Data Transformation

```javascript
// Multiply all values by 2
const result = await Volt.compute({
  operation: 'custom',
  data: [1, 2, 3, 4, 5],
  custom_function: {
    operation_type: 'map',
    params: [2.0]
  }
});
// ✓ Result: [2, 4, 6, 8, 10]
```

### Example 2: Data Filtering

```javascript
// Keep only values > 5
const result = await Volt.compute({
  operation: 'custom',
  data: [2, 8, 3, 9, 1, 6],
  custom_function: {
    operation_type: 'filter',
    params: [5.0]
  }
});
// ✓ Result: [8, 9, 6]
```

### Example 3: Statistical Aggregation

```javascript
// Calculate sum, mean, count
const result = await Volt.compute({
  operation: 'custom',
  data: [10, 20, 30, 40, 50],
  custom_function: {
    operation_type: 'reduce'
  }
});
// ✓ Result: [150, 30, 5] (sum, mean, count)
```

### Example 4: Normalization/Scaling

```javascript
// Scale data: multiply by 0.5, add 100 offset
const result = await Volt.compute({
  operation: 'custom',
  data: [0, 10, 20],
  custom_function: {
    operation_type: 'transform',
    params: [0.5, 100.0]
  }
});
// ✓ Result: [100, 105, 110]
```

---

## 4. Face Recognition Integration

### Setup Reference Image

```javascript
// Step 1: Load reference image (e.g., user's ID photo)
const fs = require('fs');
const referenceImage = fs.readFileSync('user_id_photo.jpg');

// Step 2: Store in secure location (database, cache, etc.)
// DO NOT send over unsecured networks
```

### Single Comparison

```javascript
const result = await Volt.compareFaces(
  referenceImage,
  capturedImage,
  { name: 'John Doe' }
);

console.log(result);
// Output:
// {
//   reference: {
//     name: 'John Doe',
//     gender: 'Male',
//     age_range: '25-35',
//     features: ['Face_Detected', 'High_Contrast'],
//     confidence: 92
//   },
//   captured: {
//     name: 'John Doe',
//     gender: 'Male',
//     age_range: '25-35',
//     features: ['Face_Detected', 'High_Contrast'],
//     confidence: 91
//   },
//   similarity_percentage: 89.5,
//   facial_landmarks_match: true,
//   expression_match: 'Similar',
//   is_same_person: true,
//   confidence_level: 'HIGH'
// }

if (result.is_same_person && result.confidence_level === 'HIGH') {
  console.log('✓ Identity verified');
} else {
  console.log('✗ Identity mismatch');
}
```

### Batch Verification

```javascript
async function verifyMultiplePeople(referenceImage, testImages) {
  const results = await Promise.all(
    testImages.map(test => 
      Volt.compareFaces(
        referenceImage,
        test.data,
        { name: test.name }
      )
    )
  );
  
  return results.filter(r => r.is_same_person && r.confidence_level === 'HIGH');
}

// Usage
const verified = await verifyMultiplePeople(ref, [
  { name: 'Person1', data: img1 },
  { name: 'Person2', data: img2 },
  { name: 'Person3', data: img3 }
]);

console.log(`${verified.length} people verified`);
```

---

## 5. Device Information Usage

### Get Device Capabilities

```javascript
const info = Volt.getDeviceInfo();

console.log(`
  Platform: ${info.platform}
  Physical Cores: ${info.physical_cores}
  Logical Cores: ${info.logical_cores}
  Available Memory: ${info.available_memory_mb}MB
  CPU Model: ${info.cpu_model}
`);
```

### Optimize for Device

```javascript
function optimizeForDevice() {
  const info = Volt.getDeviceInfo();
  
  // Desktop: Use all cores
  if (info.platform === 'linux' || info.platform === 'windows') {
    Volt.initPool(info.logical_cores);
    console.log(`Using all ${info.logical_cores} cores`);
  }
  
  // Mobile: Limit cores for battery
  else if (info.platform === 'ios' || info.platform === 'android') {
    const cores = Math.min(info.logical_cores, 4);
    Volt.initPool(cores);
    console.log(`Using ${cores} cores (battery optimized)`);
  }
  
  // Memory-constrained: Reduce batch size
  if (info.available_memory_mb < 2048) {
    BATCH_SIZE = 1000;
    console.log('Low memory mode: batch size = 1000');
  }
}
```

---

## 6. Real-World Use Cases

### Use Case 1: Biometric Authentication

```javascript
// Mobile app: Face-based login
const authenticateUser = async (capturedFrame, userId) => {
  // Get stored reference (from user profile)
  const reference = await database.getUserFaceReference(userId);
  
  // Compare in real-time
  const result = await Volt.compareFaces(reference, capturedFrame);
  
  if (result.is_same_person && result.confidence_level === 'HIGH') {
    // Grant access
    return await loginUser(userId);
  } else {
    throw new Error('Authentication failed');
  }
};
```

### Use Case 2: Batch Data Processing

```javascript
// Process millions of records with custom functions
const processMillion = async (largeDataset) => {
  const info = Volt.getDeviceInfo();
  
  // Chunk into manageable pieces
  const chunkSize = Math.floor(1_000_000 / info.logical_cores);
  const chunks = chunk(largeDataset, chunkSize);
  
  // Process in parallel
  const results = await Promise.all(
    chunks.map(data => 
      Volt.compute({
        operation: 'custom',
        data,
        custom_function: {
          operation_type: 'transform',
          params: [1.5, 10.0] // normalize and scale
        }
      })
    )
  );
  
  return results.flat();
};
```

### Use Case 3: Real-Time Analytics

```javascript
// Stream data processing
const analyzeStream = async (dataStream) => {
  const cores = Volt.getNumberOfCores();
  const buffer = [];
  
  for await (const dataPoint of dataStream) {
    buffer.push(dataPoint);
    
    // Process when buffer is full
    if (buffer.length >= cores * 100) {
      const stats = await Volt.compute({
        operation: 'custom',
        data: buffer,
        custom_function: {
          operation_type: 'reduce'
        }
      });
      
      console.log(`Sum: ${stats[0]}, Mean: ${stats[1]}, Count: ${stats[2]}`);
      buffer.length = 0;
    }
  }
};
```

---

## 7. Error Handling

### Safe Computation

```javascript
async function safeCompute(data, func) {
  try {
    // Validate input
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error('Data must be non-empty array');
    }
    
    if (!func.operation_type) {
      throw new Error('Function must specify operation_type');
    }
    
    // Execute
    return await Volt.compute({
      operation: 'custom',
      data,
      custom_function: func
    });
    
  } catch (error) {
    if (error.message.includes('Unknown operation')) {
      console.error('Invalid operation type:', func.operation_type);
      return null;
    } else if (error.message.includes('out of memory')) {
      console.error('Dataset too large, try chunking');
      return null;
    } else {
      throw error;
    }
  }
}
```

### Safe Face Comparison

```javascript
async function safeFaceComparison(ref, cap) {
  try {
    // Validate images are loaded
    if (!ref || !cap) {
      throw new Error('Both images required');
    }
    
    // Validate image format
    if (!(ref instanceof Uint8Array || Array.isArray(ref))) {
      throw new Error('Images must be Uint8Array or number[]');
    }
    
    const result = await Volt.compareFaces(ref, cap);
    
    // Validate result
    if (!result.is_same_person && result.confidence_level === 'LOW') {
      console.warn('Low confidence match, may need manual review');
    }
    
    return result;
    
  } catch (error) {
    console.error('Face comparison failed:', error.message);
    return null;
  }
}
```

---

## 8. Performance Tips

### 1. Initialize Once

```javascript
// ✓ Good: Initialize pool once
const Volt = require('@volt-core/node');
Volt.initPool(4);

app.get('/compute', async (req, res) => {
  const result = await Volt.compute({...});
  res.json(result);
});

// ✗ Bad: Re-initializing on each request
app.get('/compute', async (req, res) => {
  Volt.initPool(4); // Expensive!
  const result = await Volt.compute({...});
  res.json(result);
});
```

### 2. Batch Operations

```javascript
// ✓ Good: Batch multiple operations
const results = await Promise.all([
  Volt.compute({operation: 'sort_parallel', data: bigArray1}),
  Volt.compute({operation: 'sort_parallel', data: bigArray2}),
  Volt.compute({operation: 'sort_parallel', data: bigArray3})
]);

// ✗ Bad: Sequential operations
const r1 = await Volt.compute({operation: 'sort_parallel', data: bigArray1});
const r2 = await Volt.compute({operation: 'sort_parallel', data: bigArray2});
const r3 = await Volt.compute({operation: 'sort_parallel', data: bigArray3});
```

### 3. Right-Size Your Pools

```javascript
const info = Volt.getDeviceInfo();

// ✓ Optimal: Match logical cores
Volt.initPool(info.logical_cores);

// ✗ Too many: Wastes resources
Volt.initPool(128);

// ✗ Too few: Underutilizes hardware
Volt.initPool(1);
```

---

## 9. Troubleshooting

| Issue | Solution |
|-------|----------|
| "Feature not supported" | Ensure platform supports the feature. Check `Volt.getDeviceInfo().platform` |
| "Out of memory" | Reduce batch size or chunk data. Check available memory with `getDeviceInfo()` |
| "Face comparison returns wrong result" | Ensure images are properly loaded. Try high-contrast images. |
| "Slow custom functions" | Verify function parameters are correct. Try on smaller dataset first. |
| "Initialization hangs" | Check if cores are available. May be blocked by other processes. |

---

## 10. Backward Compatibility

All existing code continues to work:

```javascript
// Old operations still work perfectly
const sorted = await Volt.compute({
  operation: 'sort_parallel',
  data: [5, 2, 8]
});

const reduced = await Volt.compute({
  operation: 'reduce_sum',
  data: [1, 2, 3]
});

const blurred = await Volt.compute({
  operation: 'gaussian_blur',
  data: imageData,
  width: 1920,
  height: 1080
});
```

---

## Credits

**Built by devtar** — A forward-thinking tech company creating next-generation solutions.

### Technologies Used
- Rust core engine
- Multi-core parallelization
- WASM/Native bindings
- Real-time face recognition

### Contact
- 🌐 Website: devtar.tech
- 📧 Email: hello@devtar.tech
- 💻 GitHub: github.com/devtar-tech

---

**Version:** 1.0.0
**Last Updated:** January 22, 2026
**Status:** Production Ready ✅
