export interface ComputeTask {
  operation: string;
  data?: any;
  params?: Record<string, any>;
}

export interface ComputeResult {
  result: any;
  cores_used: number;
  execution_time_ms: number;
  task?: string;
}

export function info(): ComputeResult | any;
export function compute(task: ComputeTask): ComputeResult | any;
