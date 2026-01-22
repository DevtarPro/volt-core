// TypeScript type definitions for @volt-core/react-native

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

export interface ParticleAnimationConfig {
  gravity?: number;
  friction?: number;
  spawn_radius?: number;
}

export interface ParticleAnimationResult {
  final_positions: { x: number; y: number }[];
  execution_time_ms: number;
}

export interface VoltCoreSystemInfo {
  version: string;
  cores_available: number;
  supports_crypto: boolean;
}

export interface VoltCoreRN {
  /**
   * Get system information about available cores and features
   */
  info(): Promise<VoltCoreSystemInfo>;

  /**
   * Execute a single computation task
   * @param task - Compute task with operation, data, and optional parameters
   * @returns Result with computed data, cores used, and execution time
   */
  compute(task: ComputeTask): Promise<ComputeResult>;

  /**
   * Execute multiple computation tasks in parallel
   * @param tasks - Array of compute tasks
   * @returns Array of results executed in parallel
   */
  computeBatch(tasks: ComputeTask[]): Promise<ComputeResult[]>;

  /**
   * Simulate 10K+ particles with physics (120fps)
   * @param count - Number of particles (default 10000)
   * @param iterations - Simulation iterations (default 60 for 500ms @ 120fps)
   * @param config - Physics configuration (gravity, friction)
   * @returns Particle positions and execution time
   */
  animateParticles(
    count: number,
    iterations: number,
    config?: ParticleAnimationConfig
  ): Promise<ParticleAnimationResult>;
}

declare const VoltCore: VoltCoreRN;
export default VoltCore;

// Helper function types
export function gaussianBlur(
  imageData: number[],
  width: number,
  height: number,
  kernel_size?: number
): Promise<number[]>;

export function edgeDetect(
  imageData: number[],
  width: number,
  height: number
): Promise<number[]>;

export function sortParallel(data: number[]): Promise<number[]>;

export function reduceSum(data: number[]): Promise<number>;

export function matrixMultiply(
  matrix1: number[],
  matrix2: number[],
  size: number
): Promise<number[]>;

export function particleSimulation(
  particleCount?: number,
  iterations?: number,
  gravity?: number,
  friction?: number
): Promise<{ positions: { x: number; y: number }[]; time_ms: number }>;
