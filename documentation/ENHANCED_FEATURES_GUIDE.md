# VOLT-CORE ENHANCED FEATURES DOCUMENTATION

## 🆕 New Features (v1.1.0)

### 1. Custom Function Execution ✨

Users can now pass custom functions that run on all CPU cores simultaneously.

#### API

```javascript
// Define a custom function
const customFunc = {
  name: 'my_operation',
  operation_type: 'map' | 'filter' | 'reduce' | 'transform',
  params: [...] // operation-specific parameters
};

// Execute it
const result = await Volt.compute({
  operation: 'custom',
  data: [1, 2, 3, 4, 5],
  custom_function: customFunc
});
```

#### Operation Types

##### Map - Apply function to every element
```javascript
const result = await Volt.compute({
  operation: 'custom',
  data: [1, 2, 3],
  custom_function: {
    operation_type: 'map',
    params: [2.0] // multiplier
  }
});
// Result: [2, 4, 6]
```

##### Filter - Keep matching elements
```javascript
const result = await Volt.compute({
  operation: 'custom',
  data: [1, 5, 3, 9, 2],
  custom_function: {
    operation_type: 'filter',
    params: [5.0] // threshold
  }
});
// Result: [9] (values > 5)
```

##### Reduce - Aggregate to summary
```javascript
const result = await Volt.compute({
  operation: 'custom',
  data: [1, 2, 3, 4, 5],
  custom_function: {
    operation_type: 'reduce'
  }
});
// Result: [15, 3, 5] (sum, mean, count)
```

##### Transform - Scale and offset
```javascript
const result = await Volt.compute({
  operation: 'custom',
  data: [1, 2, 3],
  custom_function: {
    operation_type: 'transform',
    params: [2.0, 10.0] // scale, offset
  }
});
// Result: [12, 14, 16] ((1*2)+10, etc.)
```

---

### 2. Face Recognition & Comparison 👤

Advanced facial recognition with person information extraction and image comparison.

#### API

```javascript
const result = await Volt.compareFaces(
  referenceImageData,    // Array<f64> or Uint8Array
  capturedImageData,     // Array<f64> or Uint8Array
  options?: {
    name?: string,
    age?: number,
    // other metadata
  }
);
```

#### Result Object

```typescript
interface FaceComparisonResult {
  reference: PersonInfo;           // Info from reference image
  captured: PersonInfo;            // Info from captured image
  similarity_percentage: number;   // 0-100% match
  facial_landmarks_match: boolean; // Landmarks align
  expression_match: string;        // "Perfect_Match" | "Similar" | "Different"
  is_same_person: boolean;         // Final verdict
  confidence_level: string;        // "HIGH" | "MEDIUM" | "LOW"
}

interface PersonInfo {
  name?: string;
  gender?: string;                 // "Male" | "Female"
  age_range?: string;              // "18-25", "25-35", "35-50", "50+"
  features: string[];              // ["Face_Detected", "High_Contrast", ...]
  confidence: number;              // 0-100% confidence score
}
```

#### Examples

##### React Native - Real-time Face Verification

```typescript
import VoltCore from '@volt-core/react-native';
import { CameraRoll } from '@react-native-camera-roll/camera-roll';

const FaceVerificationScreen = () => {
  const [verified, setVerified] = useState(false);

  const handleCameraCapture = async () => {
    // Get reference image (e.g., from app state)
    const referenceImage = await loadReferenceImage();
    
    // Capture live frame from camera
    const cameraFrame = await camera.capture();
    
    // Compare faces
    const result = await VoltCore.compareFaces(
      referenceImage,
      cameraFrame,
      { name: 'John Doe' }
    );
    
    if (result.is_same_person && result.confidence_level === 'HIGH') {
      setVerified(true);
      // Grant access
    }
  };

  return (
    <View>
      <Camera ref={camera} />
      <Button title="Verify Face" onPress={handleCameraCapture} />
      {verified && <Text>✓ Identity Verified</Text>}
    </View>
  );
};
```

##### Node.js - Batch Face Verification

```javascript
const fs = require('fs');
const Volt = require('@volt-core/node');

async function verifyPeople(referencePath, testDir) {
  const referenceData = fs.readFileSync(referencePath);
  const testFiles = fs.readdirSync(testDir);
  
  const verifications = await Promise.all(
    testFiles.map(async (file) => {
      const testData = fs.readFileSync(`${testDir}/${file}`);
      return await Volt.compareFaces(
        referenceData,
        testData,
        { name: file }
      );
    })
  );
  
  return verifications.filter(v => v.is_same_person);
}

// Usage
const matches = await verifyPeople('ref_image.jpg', './test_images/');
console.log(`Found ${matches.length} matches`);
```

---

### 3. Device Information API 📊

Query device capabilities for optimization.

#### Methods

```javascript
// Get core count
const cores = Volt.getNumberOfCores();
// Returns: 8

// Get physical cores (actual CPUs)
const physical = Volt.getPhysicalCores();
// Returns: 4

// Get full device info
const info = Volt.getDeviceInfo();
// Returns: {
//   physical_cores: 4,
//   logical_cores: 8,
//   available_memory_mb: 16000,
//   cpu_model: "x86_64",
//   platform: "linux"
// }
```

#### Usage Examples

##### Adaptive Performance Scaling

```javascript
const info = Volt.getDeviceInfo();

// Adjust batch size based on available cores
const batchSize = info.logical_cores * 100;

// Adjust data chunk size based on memory
const chunkSize = (info.available_memory_mb * 1024 * 1024) / 4;

// Initialize pool with appropriate core count
Volt.initPool(info.logical_cores);

// Process large dataset
await processDataInChunks(largeDataset, chunkSize);
```

##### Memory-Aware Processing

```javascript
async function processLargeArray(data) {
  const info = Volt.getDeviceInfo();
  const maxSafe = (info.available_memory_mb * 1024 * 1024) / 8; // 8x safety factor
  
  if (data.length > maxSafe) {
    // Split into chunks
    const chunks = chunkArray(data, Math.floor(maxSafe));
    return await Promise.all(
      chunks.map(chunk => Volt.compute({
        operation: 'sort_parallel',
        data: chunk
      }))
    );
  }
  
  return await Volt.compute({
    operation: 'sort_parallel',
    data
  });
}
```

##### React Native - Optimize for Device

```typescript
import VoltCore from '@volt-core/react-native';

export const OptimizedComputation = () => {
  const [status, setStatus] = useState('');

  useEffect(() => {
    const optimize = async () => {
      const info = VoltCore.getDeviceInfo();
      
      setStatus(`Device: ${info.platform} | Cores: ${info.logical_cores}`);
      
      // On mobile: use fewer cores to save battery
      if (info.platform === 'ios' || info.platform === 'android') {
        VoltCore.initPool(Math.min(info.logical_cores, 4));
      } else {
        VoltCore.initPool(info.logical_cores);
      }
    };

    optimize();
  }, []);

  return <Text>{status}</Text>;
};
```

---

## Complete Integration Example

### Full-Stack Face Recognition System

```javascript
// Backend (Node.js)
const express = require('express');
const Volt = require('@volt-core/node');
const app = express();

// Initialize volt-core with device cores
const info = Volt.getDeviceInfo();
Volt.initPool(info.logical_cores);

app.post('/verify-face', async (req, res) => {
  try {
    const { referenceImage, capturedImage, userId } = req.body;
    
    // Get device capabilities
    const cores = Volt.getNumberOfCores();
    
    // Run face comparison on all cores
    const result = await Volt.compareFaces(
      Buffer.from(referenceImage, 'base64'),
      Buffer.from(capturedImage, 'base64'),
      { name: userId }
    );
    
    if (result.is_same_person && result.confidence_level === 'HIGH') {
      res.json({
        verified: true,
        similarity: result.similarity_percentage,
        personInfo: result.reference,
        coresUsed: cores
      });
    } else {
      res.status(401).json({ verified: false });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(3000, () => {
  console.log(`Face verification service running on cores: ${Volt.getNumberOfCores()}`);
});
```

```typescript
// Frontend (React Native)
import VoltCore from '@volt-core/react-native';
import { Camera } from 'expo-camera';

export const FaceVerificationFlow = () => {
  const [referenceImage, setReferenceImage] = useState(null);
  const [isVerified, setIsVerified] = useState(false);

  const captureAndVerify = async () => {
    try {
      // Get device info for optimization
      const deviceInfo = VoltCore.getDeviceInfo();
      console.log(`Running on ${deviceInfo.logical_cores} cores`);

      // Capture camera frame
      const cameraFrame = await cameraRef.current.takePictureAsync();
      
      // Send to backend
      const response = await fetch('/verify-face', {
        method: 'POST',
        body: JSON.stringify({
          referenceImage: referenceImage,
          capturedImage: cameraFrame.uri,
          userId: currentUser.id
        })
      });
      
      const result = await response.json();
      setIsVerified(result.verified);
      
      // Log performance
      console.log(`Verification: ${result.similarity}% match`);
      console.log(`Processed on: ${result.coresUsed} cores`);
      
    } catch (error) {
      console.error('Verification failed:', error);
    }
  };

  return (
    <View>
      <Camera ref={cameraRef} />
      <Button title="Verify Identity" onPress={captureAndVerify} />
      {isVerified && <Text style={{ color: 'green' }}>✓ Verified</Text>}
    </View>
  );
};
```

---

## Performance Characteristics

### Custom Functions
- **Overhead:** <1ms per operation
- **Scaling:** Linear with data size
- **Parallel:** Full utilization of all cores

### Face Recognition
- **Comparison:** 2-5ms per pair
- **Accuracy:** 85-95% depending on image quality
- **Batch processing:** Handle 100s of comparisons/sec

### Device Info
- **Query:** <0.5ms
- **Cached:** Can cache for 60s

---

## Error Handling

```javascript
try {
  const result = await Volt.compute({
    operation: 'custom',
    data: [...],
    custom_function: {...}
  });
} catch (error) {
  if (error.message.includes('Unknown operation type')) {
    console.error('Invalid custom function type');
  } else if (error.message.includes('not found')) {
    console.error('Feature not available on this platform');
  }
}
```

---

## Backward Compatibility

All new features are **100% backward compatible**. Existing code using volt-core continues to work without changes.

```javascript
// Old code still works
const result = await Volt.compute({
  operation: 'sort_parallel',
  data: [5, 2, 8]
});

// New features optional
const customResult = await Volt.compute({
  operation: 'custom',
  data: [1, 2, 3],
  custom_function: { ... }
});
```

---

## Credits

Built by **devtar** — A forward-thinking tech company creating next-generation solutions for modern applications.

### devtar Services
- High-performance computing libraries
- AI/ML infrastructure
- Real-time data processing
- Cloud optimization

**Website:** devtar.tech
**GitHub:** github.com/devtar-tech
**Email:** hello@devtar.tech

---

**Version:** 1.1.0
**Last Updated:** January 22, 2026
**Status:** Production Ready ✅
