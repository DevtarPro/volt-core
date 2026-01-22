export interface ComputeTask {
  operation: string
  data: number[]
  width?: number
  height?: number
  iterations?: number
  params?: number[]
}

export interface ComputeResult {
  result: number[]
  cores_used: number
  execution_time_ms: number
  task: string
}

export interface ComputeParams {
  width?: number
  height?: number
  iterations?: number
  params?: number[]
}

export class VoltCore {
  constructor()
  get_info(): string
  compute(task_json: string): string
  compute_batch(tasks_json: string): string
  animate_particles(config_json: string): string
}

export function createVoltCore(): VoltCore

export function compute(
  operation: string,
  data: number[],
  params?: ComputeParams
): Promise<ComputeResult>

export function computeBatch(tasks: ComputeTask[]): Promise<any>
