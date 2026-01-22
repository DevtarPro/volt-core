#!/bin/bash
set -e

echo "🔨 Building volt-core..."

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m'

# 1. Build FREE variant (debug)
echo -e "${BLUE}1. Building FREE variant (debug)...${NC}"
cargo build

# 2. Build FREE variant (release)
echo -e "${BLUE}2. Building FREE variant (release)...${NC}"
cargo build --release

# 3. Build PRO variant (release)
echo -e "${BLUE}3. Building PRO variant (release)...${NC}"
cargo build --release --features pro

# 4. Run tests
echo -e "${BLUE}4. Running tests...${NC}"
cargo test --lib --all
cargo test --lib --all --features pro
cargo test --test integration_tests

# 5. Run benchmarks
echo -e "${BLUE}5. Running benchmarks (fast)...${NC}"
cargo bench --bench core_bench -- --warm-up-time 1 --sample-size 10 2>&1 | grep -E "time:|Benchmarking" || echo "Benchmarks completed"

echo -e "${GREEN}✅ All builds complete!${NC}"
echo ""
echo "Artifacts:"
echo "  Debug FREE:     target/debug/volt_core.rlib"
echo "  Release FREE:   target/release/volt_core.rlib"
echo "  Release PRO:    target/release/volt_core.rlib (with pro feature)"
echo ""
echo "Next steps:"
echo "  - Web/WASM:     wasm-pack build volt-core --target web"
echo "  - React Native: cargo-ndk + cargo-lipo"
echo "  - Node.js:      napi-rs setup"
