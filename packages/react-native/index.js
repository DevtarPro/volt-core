// React Native bridging layer for volt-core
// Provides synchronous access to Rust computation engine

import { NativeModules } from 'react-native';

const { VoltCoreNative } = NativeModules;

/**
 * @typedef {Object} ComputeTask
 * @property {string} operation
 * @property {number[] | string} data
 * @property {Object} [params]
 * @property {number} [params.width]
 * @property {number} [params.height]
 * @property {number} [params.threshold]
 * @property {number} [params.scale]
 * @property {number} [params.kernel_size]
 * @property {number} [params.iterations]
 * @property {number} [params.gravity]
 * @property {number} [params.friction]
 */

/**
 * @typedef {Object} ComputeResult
 * @property {number[] | string | Object} result
 * @property {number} cores_used
 * @property {number} execution_time_ms
 */

const VoltCore = {
  async info() {
    return await VoltCoreNative.info();
  },

  async compute(task) {
    return await VoltCoreNative.compute(JSON.stringify(task));
  },

  async computeBatch(tasks) {
    const results = await VoltCoreNative.computeBatch(JSON.stringify(tasks));
    return results.map((r) => JSON.parse(r));
  },

  async animateParticles(count, iterations, config = {}) {
    return await VoltCoreNative.animateParticles(count, iterations, config);
  },
};

export default VoltCore;

// Helper functions for common operations

/**
 * Apply Gaussian blur to image data
 * @param {number[]} imageData
 * @param {number} width
 * @param {number} height
 * @param {number} [kernel_size=5]
 * @returns {Promise<number[]>}
 */
export async function gaussianBlur(imageData, width, height, kernel_size = 5) {
  const result = await VoltCore.compute({
    operation: 'gaussian_blur',
    data: imageData,
    params: { width, height, kernel_size },
  });
  return result.result;
}

/**
 * Detect edges in image data
 * @param {number[]} imageData
 * @param {number} width
 * @param {number} height
 * @returns {Promise<number[]>}
 */
export async function edgeDetect(imageData, width, height) {
  const result = await VoltCore.compute({
    operation: 'edge_detect',
    data: imageData,
    params: { width, height },
  });
  return result.result;
}

/**
 * Sort array in parallel
 * @param {number[]} data
 * @returns {Promise<number[]>}
 */
export async function sortParallel(data) {
  const result = await VoltCore.compute({
    operation: 'sort_parallel',
    data: data,
  });
  return result.result;
}

/**
 * Reduce array by summing
 * @param {number[]} data
 * @returns {Promise<number>}
 */
export async function reduceSum(data) {
  const result = await VoltCore.compute({
    operation: 'reduce_sum',
    data: data,
  });
  return result.result[0];
}

/**
 * Multiply two matrices
 * @param {number[]} matrix1
 * @param {number[]} matrix2
 * @param {number} size
 * @returns {Promise<number[]>}
 */
export async function matrixMultiply(matrix1, matrix2, size) {
  const result = await VoltCore.compute({
    operation: 'matrix_multiply',
    data: matrix1,
    params: { scale: matrix2.length / size },
  });
  return result.result;
}

/**
 * Simulate particle system
 * @param {number} [particleCount=10000]
 * @param {number} [iterations=60]
 * @param {number} [gravity=0.1]
 * @param {number} [friction=0.99]
 * @returns {Promise<{positions: {x: number, y: number}[], time_ms: number}>}
 */
export async function particleSimulation(
  particleCount = 10000,
  iterations = 60,
  gravity = 0.1,
  friction = 0.99
) {
  const result = await VoltCore.animateParticles(particleCount, iterations, {
    gravity,
    friction,
  });
  return {
    positions: result.final_positions,
    time_ms: result.execution_time_ms,
  };
}
