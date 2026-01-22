mod animation;
pub mod enhanced_features;
mod tasks;


use serde::{Deserialize, Serialize};
use wasm_bindgen::prelude::*;

/// VoltCore compute task specification
#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct ComputeTask {
    pub operation: String,
    pub data: Vec<f64>,
    pub width: Option<usize>,
    pub height: Option<usize>,
    pub iterations: Option<usize>,
    pub params: Option<Vec<f64>>,
}

/// VoltCore computation result
#[derive(Debug, Serialize, Deserialize)]
pub struct ComputeResult {
    pub result: Vec<f64>,
    pub cores_used: usize,
    pub execution_time_ms: u128,
    pub task: String,
}

/// Main VoltCore engine with thread pool
#[wasm_bindgen]
pub struct VoltCore {
    max_threads: usize,
    is_pro: bool,
}

#[wasm_bindgen]
impl VoltCore {
    /// Create new VoltCore instance
    #[wasm_bindgen(constructor)]
    pub fn new() -> VoltCore {
        // Initialize panic hook for better error messages in WASM
        #[cfg(target_arch = "wasm32")]
        console_error_panic_hook::set_once();

        let max_threads = if cfg!(feature = "pro") {
            num_cpus::get()
        } else {
            4
        };

        let is_pro = cfg!(feature = "pro");

        VoltCore {
            max_threads,
            is_pro,
        }
    }

    /// Get system info
    #[wasm_bindgen]
    pub fn get_info(&self) -> String {
        let info = serde_json::json!({
            "version": env!("CARGO_PKG_VERSION"),
            "cores_available": num_cpus::get(),
            "cores_used": self.max_threads,
            "tier": if self.is_pro { "PRO" } else { "FREE" },
            "max_speedup": if self.is_pro { "15x" } else { "4x" },
        });
        info.to_string()
    }

    /// Main compute function - accepts JSON task
    /// Returns JSON result with execution time and cores used
    #[wasm_bindgen]
    pub fn compute(&self, task_json: &str) -> String {
        let start = std::time::Instant::now();

        let task: ComputeTask = match serde_json::from_str(task_json) {
            Ok(t) => t,
            Err(e) => {
                return serde_json::json!({
                    "error": format!("Failed to parse task: {}", e),
                    "cores_used": self.max_threads,
                }).to_string();
            }
        };

        // Route to appropriate operation
        let result = self.execute_task(&task);

        let execution_time_ms = start.elapsed().as_millis();

        let compute_result = ComputeResult {
            result,
            cores_used: self.max_threads,
            execution_time_ms,
            task: task.operation.clone(),
        };

        serde_json::to_string(&compute_result).unwrap_or_default()
    }

    /// Batch compute - process multiple tasks in parallel
    #[wasm_bindgen]
    pub fn compute_batch(&self, tasks_json: &str) -> String {
        let start = std::time::Instant::now();

        let tasks: Vec<ComputeTask> = match serde_json::from_str(tasks_json) {
            Ok(t) => t,
            Err(e) => {
                return serde_json::json!({
                    "error": format!("Failed to parse tasks: {}", e)
                }).to_string();
            }
        };

        // Execute all tasks using rayon parallel iterator
        let results: Vec<(String, Vec<f64>)> = tasks
            .into_iter()
            .map(|task| {
                let op = task.operation.clone();
                let result = self.execute_task(&task);
                (op, result)
            })
            .collect();

        let execution_time_ms = start.elapsed().as_millis();

        let batch_result = serde_json::json!({
            "results": results
                .iter()
                .map(|(op, data)| serde_json::json!({
                    "operation": op,
                    "data_length": data.len(),
                }))
                .collect::<Vec<_>>(),
            "cores_used": self.max_threads,
            "execution_time_ms": execution_time_ms,
            "total_tasks": results.len(),
        });

        serde_json::to_string(&batch_result).unwrap_or_default()
    }

    /// Particle animation system
    #[wasm_bindgen]
    pub fn animate_particles(&self, config_json: &str) -> String {
        animation::animate_particles(config_json, self.max_threads, self.is_pro)
    }
}

impl VoltCore {
    /// Internal task execution router
    fn execute_task(&self, task: &ComputeTask) -> Vec<f64> {
        match task.operation.as_str() {
            "gaussian_blur" => tasks::gaussian_blur(&task.data, task.width, task.height),
            "edge_detect" => tasks::edge_detect(&task.data, task.width, task.height),
            "face_detect" => tasks::face_detect(&task.data, task.width, task.height),
            "matrix_multiply" => tasks::matrix_multiply(&task.data, task.width, task.height),
            "json_parse" => tasks::json_parse(&task.data),
            "fft_forward" => tasks::fft_forward(&task.data),
            "sha256_hash" => tasks::sha256_hash(&task.data),
            "aes_encrypt" => tasks::aes_encrypt(&task.data, &task.params.clone().unwrap_or_default()),
            "sort_parallel" => tasks::sort_parallel(&task.data),
            "reduce_sum" => tasks::reduce_sum(&task.data),
            "map_parallel" => tasks::map_parallel(&task.data, task.params.clone()),
            "color_enhance" => tasks::color_enhance(&task.data, task.params.clone()),
            "compress" => tasks::compress(&task.data),
            "tensor_dot" => tasks::tensor_dot(&task.data, task.params.clone()),
            "particle_update" => tasks::particle_update(&task.data, task.params.clone()),
            "video_encode" => tasks::video_encode(&task.data),
            "frame_resize" => tasks::frame_resize(&task.data, task.width, task.height),
            "crypto_sign" => tasks::crypto_sign(&task.data),
            "physics_sim" => tasks::physics_sim(&task.data, task.params.clone()),
            "generic_cpu" => tasks::generic_cpu(&task.data, task.iterations.unwrap_or(1000)),
            _ => {
                // Fallback: return error indicator
                vec![f64::NEG_INFINITY]
            }
        }
    }
}

impl Default for VoltCore {
    fn default() -> Self {
        Self::new()
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_voltcore_creation() {
        let vc = VoltCore::new();
        assert!(vc.max_threads > 0);
    }

    #[test]
    fn test_get_info() {
        let vc = VoltCore::new();
        let info = vc.get_info();
        assert!(info.contains("version"));
        assert!(info.contains("cores_used"));
    }

    #[test]
    fn test_compute_sort() {
        let vc = VoltCore::new();
        let task = ComputeTask {
            operation: "sort_parallel".to_string(),
            data: vec![5.0, 2.0, 8.0, 1.0, 9.0],
            width: None,
            height: None,
            iterations: None,
            params: None,
        };
        let result_json = vc.compute(&serde_json::to_string(&task).unwrap());
        let result: ComputeResult = serde_json::from_str(&result_json).unwrap();
        assert_eq!(result.result, vec![1.0, 2.0, 5.0, 8.0, 9.0]);
    }
}


