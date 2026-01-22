use volt_core::{VoltCore, ComputeTask};
use serde_json::json;

#[test]
fn test_voltcore_info() {
    let vc = VoltCore::new();
    let info_str = vc.get_info();
    let info: serde_json::Value = serde_json::from_str(&info_str).unwrap();
    assert!(info.get("version").is_some());
    assert!(info.get("cores_used").is_some());
}

#[test]
fn test_gaussian_blur() {
    let vc = VoltCore::new();
    let task_data = vec![1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0, 9.0];
    let task = ComputeTask {
        operation: "gaussian_blur".to_string(),
        data: task_data,
        width: Some(3),
        height: Some(3),
        iterations: None,
        params: None,
    };
    let result_str = vc.compute(&serde_json::to_string(&task).unwrap());
    let result: serde_json::Value = serde_json::from_str(&result_str).unwrap();
    assert!(result.get("result").is_some());
    assert!(result.get("cores_used").is_some());
    assert!(result.get("execution_time_ms").is_some());
}

#[test]
fn test_edge_detect() {
    let vc = VoltCore::new();
    let task = ComputeTask {
        operation: "edge_detect".to_string(),
        data: vec![1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0, 9.0],
        width: Some(3),
        height: Some(3),
        iterations: None,
        params: None,
    };
    let result_str = vc.compute(&serde_json::to_string(&task).unwrap());
    let result: serde_json::Value = serde_json::from_str(&result_str).unwrap();
    assert!(!result.get("result").unwrap().as_array().unwrap().is_empty());
}

#[test]
fn test_sort_parallel() {
    let vc = VoltCore::new();
    let data = vec![64.0, 34.0, 25.0, 12.0, 22.0, 11.0, 90.0];
    let task = ComputeTask {
        operation: "sort_parallel".to_string(),
        data,
        width: None,
        height: None,
        iterations: None,
        params: None,
    };
    let result_str = vc.compute(&serde_json::to_string(&task).unwrap());
    let result: serde_json::Value = serde_json::from_str(&result_str).unwrap();
    let sorted = result
        .get("result")
        .unwrap()
        .as_array()
        .unwrap()
        .iter()
        .map(|v| v.as_f64().unwrap())
        .collect::<Vec<_>>();
    assert_eq!(sorted, vec![11.0, 12.0, 22.0, 25.0, 34.0, 64.0, 90.0]);
}

#[test]
fn test_matrix_multiply() {
    let vc = VoltCore::new();
    let data = vec![1.0, 2.0, 3.0, 4.0];
    let task = ComputeTask {
        operation: "matrix_multiply".to_string(),
        data,
        width: Some(2),
        height: Some(2),
        iterations: None,
        params: None,
    };
    let result_str = vc.compute(&serde_json::to_string(&task).unwrap());
    let result: serde_json::Value = serde_json::from_str(&result_str).unwrap();
    assert!(!result.get("result").unwrap().as_array().unwrap().is_empty());
}

#[test]
fn test_json_parse() {
    let vc = VoltCore::new();
    let data = vec![1.0, 2.0, 3.0, 4.0, 5.0];
    let task = ComputeTask {
        operation: "json_parse".to_string(),
        data,
        width: None,
        height: None,
        iterations: None,
        params: None,
    };
    let result_str = vc.compute(&serde_json::to_string(&task).unwrap());
    let result: serde_json::Value = serde_json::from_str(&result_str).unwrap();
    let results = result.get("result").unwrap().as_array().unwrap();
    // Should return [sum, mean, count]
    assert_eq!(results.len(), 3);
    assert_eq!(results[0].as_f64().unwrap(), 15.0); // sum
    assert_eq!(results[1].as_f64().unwrap(), 3.0); // mean
}

#[test]
fn test_reduce_sum() {
    let vc = VoltCore::new();
    let data = vec![1.0, 2.0, 3.0, 4.0, 5.0];
    let task = ComputeTask {
        operation: "reduce_sum".to_string(),
        data,
        width: None,
        height: None,
        iterations: None,
        params: None,
    };
    let result_str = vc.compute(&serde_json::to_string(&task).unwrap());
    let result: serde_json::Value = serde_json::from_str(&result_str).unwrap();
    let sum = result.get("result").unwrap().as_array().unwrap()[0].as_f64().unwrap();
    assert_eq!(sum, 15.0);
}

#[test]
fn test_map_parallel() {
    let vc = VoltCore::new();
    let data = vec![1.0, 2.0, 3.0];
    let task = ComputeTask {
        operation: "map_parallel".to_string(),
        data,
        width: None,
        height: None,
        iterations: None,
        params: Some(vec![2.0]),
    };
    let result_str = vc.compute(&serde_json::to_string(&task).unwrap());
    let result: serde_json::Value = serde_json::from_str(&result_str).unwrap();
    assert_eq!(
        result.get("result").unwrap().as_array().unwrap().len(),
        3
    );
}

#[test]
fn test_compress() {
    let vc = VoltCore::new();
    let data = vec![1.0, 2.0, 3.0, 4.0, 5.0];
    let task = ComputeTask {
        operation: "compress".to_string(),
        data,
        width: None,
        height: None,
        iterations: None,
        params: None,
    };
    let result_str = vc.compute(&serde_json::to_string(&task).unwrap());
    let result: serde_json::Value = serde_json::from_str(&result_str).unwrap();
    let compressed = result.get("result").unwrap().as_array().unwrap();
    assert_eq!(compressed.len(), 5); // First value + 4 deltas
}

#[test]
fn test_sha256_hash() {
    let vc = VoltCore::new();
    let data = vec![1.0, 2.0, 3.0];
    let task = ComputeTask {
        operation: "sha256_hash".to_string(),
        data,
        width: None,
        height: None,
        iterations: None,
        params: None,
    };
    let result_str = vc.compute(&serde_json::to_string(&task).unwrap());
    let result: serde_json::Value = serde_json::from_str(&result_str).unwrap();
    let hash = result.get("result").unwrap().as_array().unwrap();
    assert!(hash.len() > 0);
}

#[test]
fn test_generic_cpu() {
    let vc = VoltCore::new();
    let data = vec![1.0, 2.0, 3.0];
    let task = ComputeTask {
        operation: "generic_cpu".to_string(),
        data,
        width: None,
        height: None,
        iterations: Some(100),
        params: None,
    };
    let result_str = vc.compute(&serde_json::to_string(&task).unwrap());
    let result: serde_json::Value = serde_json::from_str(&result_str).unwrap();
    assert!(!result.get("result").unwrap().as_array().unwrap().is_empty());
    assert!(result.get("execution_time_ms").is_some());
}

#[test]
fn test_batch_compute() {
    let vc = VoltCore::new();
    let tasks = vec![
        ComputeTask {
            operation: "sort_parallel".to_string(),
            data: vec![5.0, 2.0, 8.0],
            width: None,
            height: None,
            iterations: None,
            params: None,
        },
        ComputeTask {
            operation: "reduce_sum".to_string(),
            data: vec![1.0, 2.0, 3.0],
            width: None,
            height: None,
            iterations: None,
            params: None,
        },
    ];
    let result_str = vc.compute_batch(&serde_json::to_string(&tasks).unwrap());
    let result: serde_json::Value = serde_json::from_str(&result_str).unwrap();
    assert_eq!(result.get("total_tasks").unwrap().as_u64().unwrap(), 2);
}

#[test]
fn test_animate_particles() {
    let vc = VoltCore::new();
    let config = json!({
        "count": 1000,
        "iterations": 10,
        "physics": true
    });
    let result_str = vc.animate_particles(&config.to_string());
    let result: serde_json::Value = serde_json::from_str(&result_str).unwrap();
    assert!(result.get("particles").is_some());
    assert!(result.get("cores_used").is_some());
}

#[test]
fn test_particle_update() {
    let vc = VoltCore::new();
    let data = vec![1.0, 2.0, 3.0, 4.0, 5.0];
    let task = ComputeTask {
        operation: "particle_update".to_string(),
        data,
        width: None,
        height: None,
        iterations: None,
        params: Some(vec![0.1]),
    };
    let result_str = vc.compute(&serde_json::to_string(&task).unwrap());
    let result: serde_json::Value = serde_json::from_str(&result_str).unwrap();
    assert!(!result.get("result").unwrap().as_array().unwrap().is_empty());
}

#[test]
fn test_physics_sim() {
    let vc = VoltCore::new();
    let data = vec![0.0, 1.0, 2.0];
    let task = ComputeTask {
        operation: "physics_sim".to_string(),
        data,
        width: None,
        height: None,
        iterations: None,
        params: Some(vec![9.81]),
    };
    let result_str = vc.compute(&serde_json::to_string(&task).unwrap());
    let result: serde_json::Value = serde_json::from_str(&result_str).unwrap();
    assert!(!result.get("result").unwrap().as_array().unwrap().is_empty());
}
