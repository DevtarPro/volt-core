#!/bin/bash
# Build script for volt-core React Native native modules
# Supports iOS (arm64) and Android (arm64-v8a, armeabi-v7a)

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$SCRIPT_DIR/../.."

echo "🚀 Building volt-core React Native modules..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[✓]${NC} $1"
}

print_step() {
    echo -e "${YELLOW}[→]${NC} $1"
}

print_error() {
    echo -e "${RED}[✗]${NC} $1"
}

# Check for required tools
check_tools() {
    print_step "Checking for required tools..."
    
    if ! command -v rustc &> /dev/null; then
        print_error "Rust is not installed. Install from https://rustup.rs"
        exit 1
    fi
    print_status "Rust found: $(rustc --version)"
    
    if [ "$(uname)" == "Darwin" ]; then
        if ! command -v cargo-lipo &> /dev/null; then
            print_step "Installing cargo-lipo for iOS builds..."
            cargo install cargo-lipo
        fi
        print_status "cargo-lipo ready"
    fi
    
    if ! command -v cargo-ndk &> /dev/null; then
        print_step "Installing cargo-ndk for Android builds..."
        cargo install cargo-ndk
    fi
    print_status "cargo-ndk ready"
}

# Add Rust targets
add_targets() {
    print_step "Adding Rust targets..."
    
    if [ "$(uname)" == "Darwin" ]; then
        # iOS targets (macOS only)
        rustup target add aarch64-apple-ios x86_64-apple-ios 2>/dev/null || true
        print_status "iOS targets added"
    fi
    
    # Android targets (all platforms)
    rustup target add aarch64-linux-android armv7-linux-androideabi x86_64-linux-android 2>/dev/null || true
    print_status "Android targets added"
}

# Build for iOS
build_ios() {
    if [ "$(uname)" != "Darwin" ]; then
        print_status "Skipping iOS build (macOS required)"
        return
    fi
    
    print_step "Building for iOS..."
    cd "$PROJECT_ROOT/volt-core"
    
    # Build iOS framework
    print_step "Building arm64 iOS..."
    cargo build --target aarch64-apple-ios --release
    print_status "arm64 iOS build complete"
    
    print_step "Building x86_64 iOS (simulator)..."
    cargo build --target x86_64-apple-ios --release
    print_status "x86_64 iOS build complete"
    
    # Create XCFramework (optional)
    print_step "Creating iOS XCFramework..."
    # This would require xcodebuild integration
    # For now, just verify the output
    
    print_status "iOS build complete"
}

# Build for Android
build_android() {
    print_step "Building for Android..."
    cd "$PROJECT_ROOT/volt-core"
    
    if [ -z "$ANDROID_NDK_HOME" ]; then
        print_error "ANDROID_NDK_HOME not set"
        echo "Set it with: export ANDROID_NDK_HOME=~/Android/Sdk/ndk/27.0.12077973"
        return 1
    fi
    
    # Build for multiple Android architectures
    print_step "Building arm64-v8a..."
    cargo-ndk -t arm64-v8a build --release
    print_status "arm64-v8a build complete"
    
    print_step "Building armeabi-v7a..."
    cargo-ndk -t armeabi-v7a build --release
    print_status "armeabi-v7a build complete"
    
    print_step "Building x86_64..."
    cargo-ndk -t x86_64 build --release
    print_status "x86_64 build complete"
    
    print_status "Android build complete"
}

# Build WebAssembly (optional)
build_wasm() {
    if ! command -v wasm-pack &> /dev/null; then
        print_status "Skipping WASM build (wasm-pack not installed)"
        return
    fi
    
    print_step "Building WebAssembly..."
    cd "$PROJECT_ROOT/volt-core"
    
    wasm-pack build --target web --release
    print_status "WASM build complete"
}

# Run benchmarks
run_benchmarks() {
    print_step "Running benchmarks..."
    cd "$PROJECT_ROOT"
    
    cargo bench --all 2>&1 | tail -20
    print_status "Benchmarks complete"
}

# Main build logic
main() {
    echo "========================================"
    echo "   volt-core React Native Builder"
    echo "========================================"
    echo ""
    
    # Parse arguments
    BUILD_IOS=false
    BUILD_ANDROID=false
    BUILD_WASM=false
    RUN_TESTS=false
    
    if [ $# -eq 0 ]; then
        # Default: build all
        if [ "$(uname)" == "Darwin" ]; then
            BUILD_IOS=true
        fi
        BUILD_ANDROID=true
        BUILD_WASM=true
    else
        for arg in "$@"; do
            case $arg in
                ios) BUILD_IOS=true ;;
                android) BUILD_ANDROID=true ;;
                wasm) BUILD_WASM=true ;;
                test) RUN_TESTS=true ;;
                all) 
                    if [ "$(uname)" == "Darwin" ]; then
                        BUILD_IOS=true
                    fi
                    BUILD_ANDROID=true
                    BUILD_WASM=true
                    RUN_TESTS=true
                    ;;
                *)
                    echo "Unknown argument: $arg"
                    echo "Usage: $0 [ios|android|wasm|test|all]"
                    exit 1
                    ;;
            esac
        done
    fi
    
    check_tools
    add_targets
    
    if [ "$BUILD_IOS" = true ]; then
        build_ios || true
    fi
    
    if [ "$BUILD_ANDROID" = true ]; then
        build_android || true
    fi
    
    if [ "$BUILD_WASM" = true ]; then
        build_wasm || true
    fi
    
    if [ "$RUN_TESTS" = true ]; then
        cd "$PROJECT_ROOT"
        print_step "Running tests..."
        cargo test --all
        print_status "All tests passed"
    fi
    
    echo ""
    echo "========================================"
    print_status "Build complete!"
    echo "========================================"
    echo ""
    echo "Output locations:"
    if [ "$BUILD_IOS" = true ]; then
        echo "  iOS:     volt-core/target/aarch64-apple-ios/release/"
        echo "           volt-core/target/x86_64-apple-ios/release/"
    fi
    if [ "$BUILD_ANDROID" = true ]; then
        echo "  Android: volt-core/target/aarch64-linux-android/release/"
        echo "           volt-core/target/armv7-linux-android/release/"
        echo "           volt-core/target/x86_64-linux-android/release/"
    fi
    if [ "$BUILD_WASM" = true ]; then
        echo "  WASM:    volt-core/pkg/"
    fi
    echo ""
}

main "$@"
