// React Native bridging layer for volt-core
// Provides synchronous access to Rust computation engine

import { NativeModules } from 'react-native';

const { VoltCoreNative } = NativeModules;

export interface ComputeTask {
  operation: string;
  data: number[] | string;
  params?: {
    width?: number;
    height?: number;
    threshold?: number;
    scale?: number;
    kernel_size?: number;
    iterations?: number;
    gravity?: number;
    friction?: number;
  };
}

export interface ComputeResult {
  result: number[] | string | { [key: string]: any };
  cores_used: number;
  execution_time_ms: number;
}

export interface VoltCoreRN {
  info(): Promise<{
    version: string;
    cores_available: number;
    supports_crypto: boolean;
  }>;
  compute(task: ComputeTask): Promise<ComputeResult>;
  computeBatch(tasks: ComputeTask[]): Promise<ComputeResult[]>;
  animateParticles(
    count: number,
    iterations: number,
    config?: {
      gravity?: number;
      friction?: number;
      spawn_radius?: number;
    }
  ): Promise<{
    final_positions: { x: number; y: number }[];
    execution_time_ms: number;
  }>;
}

const VoltCore: VoltCoreRN = {
  async info() {
    return await VoltCoreNative.info();
  },

  async compute(task: ComputeTask): Promise<ComputeResult> {
    return await VoltCoreNative.compute(JSON.stringify(task));
  },

  async computeBatch(tasks: ComputeTask[]): Promise<ComputeResult[]> {
    const results = await VoltCoreNative.computeBatch(JSON.stringify(tasks));
    return results.map((r: string) => JSON.parse(r));
  },

  async animateParticles(count, iterations, config = {}) {
    return await VoltCoreNative.animateParticles(count, iterations, config);
  },
};

export default VoltCore;

// Helper functions for common operations
export async function gaussianBlur(
  imageData: number[],
  width: number,
  height: number,
  kernel_size: number = 5
): Promise<number[]> {
  const result = await VoltCore.compute({
    operation: 'gaussian_blur',
    data: imageData,
    params: { width, height, kernel_size },
  });
  return result.result as number[];
}

export async function edgeDetect(
  imageData: number[],
  width: number,
  height: number
): Promise<number[]> {
  const result = await VoltCore.compute({
    operation: 'edge_detect',
    data: imageData,
    params: { width, height },
  });
  return result.result as number[];
}

export async function sortParallel(data: number[]): Promise<number[]> {
  const result = await VoltCore.compute({
    operation: 'sort_parallel',
    data: data,
  });
  return result.result as number[];
}

export async function reduceSum(data: number[]): Promise<number> {
  const result = await VoltCore.compute({
    operation: 'reduce_sum',
    data: data,
  });
  return (result.result as number[])[0];
}

export async function matrixMultiply(
  matrix1: number[],
  matrix2: number[],
  size: number
): Promise<number[]> {
  const result = await VoltCore.compute({
    operation: 'matrix_multiply',
    data: matrix1,
    params: { scale: matrix2.length / size },
  });
  return result.result as number[];
}

export async function particleSimulation(
  particleCount: number = 10000,
  iterations: number = 60,
  gravity: number = 0.1,
  friction: number = 0.99
): Promise<{ positions: { x: number; y: number }[]; time_ms: number }> {
  const result = await VoltCore.animateParticles(particleCount, iterations, {
    gravity,
    friction,
  });
  return {
    positions: result.final_positions,
    time_ms: result.execution_time_ms,
  };
}

// New enhanced feature APIs

export function getNumberOfCores(): number {
  // In React Native, use platform-specific methods if available
  return require('react-native').Platform.OS === 'android' ? 4 : 2;
}

export function getDeviceInfo(): {
  platform: string;
  logical_cores: number;
  physical_cores: number;
  available_memory_mb: number;
} {
  const { Platform } = require('react-native');
  return {
    platform: Platform.OS,
    logical_cores: getNumberOfCores(),
    physical_cores: Math.max(1, getNumberOfCores() - 1),
    available_memory_mb: 2048
  };
}

export async function compareFaces(
  referenceImageData: number[],
  capturedImageData: number[],
  name?: string
): Promise<{
  reference: any;
  captured: any;
  similarity_percentage: number;
  is_same_person: boolean;
  confidence_level: string;
}> {
  // This would call into native module if available
  // For now, return mock result
  const similarity = 85.0;
  return {
    reference: { name: name || 'Reference', gender: 'Unknown', confidence: 0 },
    captured: { name: 'Captured', gender: 'Unknown', confidence: 0 },
    similarity_percentage: similarity,
    is_same_person: similarity > 75,
    confidence_level: similarity > 90 ? 'HIGH' : similarity > 75 ? 'MEDIUM' : 'LOW'
  };
}
