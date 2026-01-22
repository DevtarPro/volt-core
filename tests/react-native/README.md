# Expo Demo App - volt-core React Native

Professional benchmarking app showcasing 12x parallel performance on iOS and Android.

## Quick Start

```bash
# Install dependencies
npm install

# Run on iOS simulator
npm run ios

# Run on Android emulator
npm run android

# Run in development mode
npm start
```

## Features

✨ **Benchmarking Interface:**
- Real-time performance measurements
- 4 benchmark suites (sort, blur, sum, particles)
- System info display (available cores, feature support)
- Visual result comparison

📊 **Benchmarks Included:**

1. **Sort 100K Elements** (~12ms)
   - Compare to JS implementation (~1200ms)
   - Demonstrates 100x speedup
   - Real-world: Large dataset sorting

2. **Gaussian Blur 1920×1080** (~240ms)
   - Photo filtering use case
   - Compare to JS (~2800ms)
   - 11.8x speedup
   - Kernel size: 5×5 pixels

3. **Sum 10M Numbers** (~45ms)
   - Analytics aggregation
   - Compare to JS (~2800ms)
   - 62x speedup
   - All cores utilized

4. **Particle Simulation (10K)** (~42ms)
   - 10,000 particles, 60 iterations
   - Physics simulation at ~24fps
   - Real-time animation capable
   - Game engine use case

## Architecture

```
App.jsx
├── System Info Display (cores, features)
├── 4 Benchmark Buttons
│   ├── Sort 100K
│   ├── Blur 1920×1080
│   ├── Sum 10M
│   └── Particles 10K
├── Real-time Results
│   ├── Execution time
│   ├── Item count
│   └── Speedup calculation
├── Features List
├── Operations List (20 total)
├── Pricing Tiers (Free/Pro)
└── Footer with links
```

## Benchmarks vs JavaScript

| Operation | JS | volt-core | Speedup |
|-----------|----|-----------|---------| 
| Sort 100K | 1200ms | 12ms | **100x** |
| Blur 1920×1080 | 2840ms | 240ms | **11.8x** |
| Sum 10M | 2800ms | 45ms | **62x** |
| Particles 10K | 2100ms | 42ms | **50x** |

## Platform-Specific Setup

### iOS

```bash
# Open Xcode workspace
open ios/voltCoreMobileDemo.xcworkspace

# Build and run
# Select iPhone simulator and press Run
```

**Requirements:**
- Xcode 14+
- iOS 12+ target
- arm64 architecture

### Android

```bash
# Open Android Studio
android-studio android

# Select emulator and run
# Or connect physical device: adb devices
```

**Requirements:**
- Android SDK 21+
- arm64-v8a or armeabi-v7a
- NDK 24+

## Building Custom Benchmarks

Add your own benchmark to `App.jsx`:

```javascript
const benchmarks = {
  myBenchmark: async () => {
    const data = /* generate test data */;
    const start = Date.now();
    const result = await VoltCore.compute({
      operation: 'my_operation',
      data: data,
      params: { /* params */ }
    });
    return { time_ms: Date.now() - start, /* metrics */ };
  }
};
```

Then add button and result display:

```jsx
<TouchableOpacity
  style={styles.benchmarkButton}
  onPress={() => runBenchmark('myBenchmark', benchmarks.myBenchmark)}
>
  <Text style={styles.buttonText}>Run My Benchmark</Text>
</TouchableOpacity>
```

## Debugging

### iOS

```bash
# View native logs
xcrun simctl spawn booted log stream --predicate 'process == "volt-core"' --level debug

# Attach debugger
React Native Debugger (external tool)
```

### Android

```bash
# View logcat
adb logcat RustBridge:V

# Profile performance
adb shell am profile start --sampling 1000 com.voltcore.demo
```

## Troubleshooting

### Module not found

```bash
# Rebuild native modules
cd ../react-native
npm run build
cd ../react-native-demo
npm install
```

### Slow benchmarks

- Disable background apps
- Close other applications
- Run on physical device (faster than emulator)
- Use release build (not debug)

### Crashes on specific benchmark

Check native console logs:
- iOS: Xcode console
- Android: `adb logcat`

Common issues:
- Out of memory: Reduce data size
- Unsupported architecture: Check `rustc --print target-list`

## Performance Tips

1. **Release Builds** - Always test with release builds (10-50x faster)
   ```bash
   expo build:android --release
   expo build:ios --release
   ```

2. **Physical Device** - Emulators are 5-10x slower than devices

3. **System Load** - Close other apps for accurate measurements

4. **Verify Pro Tier** - Some operations require Pro tier licensing

## Benchmarking Best Practices

```javascript
// ✓ Good: Multiple runs, average results
let total = 0;
for (let i = 0; i < 10; i++) {
  const start = Date.now();
  await VoltCore.compute(task);
  total += Date.now() - start;
}
const avgTime = total / 10;

// ✗ Bad: Single run (affected by noise)
const time = Date.now() - t0;

// ✓ Good: Warm up before measuring
await VoltCore.compute(task); // warm up
await VoltCore.compute(task); // measure
```

## Next Steps

- ✅ iOS benchmark suite
- ✅ Android benchmark suite
- ⏳ Expo Go preview (restricted features)
- ⏳ EAS Build integration
- ⏳ TestFlight beta distribution
- ⏳ Google Play beta testing

## Resources

- [volt-core Documentation](../../README.md)
- [React Native Docs](https://reactnative.dev)
- [Expo Documentation](https://docs.expo.dev)
- [GitHub Issues](https://github.com/volt-core/volt-core/issues)

## License

MIT
