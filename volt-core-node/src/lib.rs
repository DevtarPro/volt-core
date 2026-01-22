use napi::bindgen_prelude::*;
use napi_derive::napi;
use std::time::Instant;

#[napi]
pub fn info() -> String {
    // Delegate to volt-core's VoltCore get_info
    let vc = volt_core::VoltCore::new();
    vc.get_info()
}

#[napi]
pub fn compute(task_json: String) -> String {
    // Create a VoltCore instance and execute the task JSON string
    let vc = volt_core::VoltCore::new();
    let start = Instant::now();
    let output = vc.compute(&task_json);
    let elapsed_ms = start.elapsed().as_millis();

    // Attach execution_time_ms if the output is a valid JSON object
    if let Ok(mut v) = serde_json::from_str::<serde_json::Value>(&output) {
        if let serde_json::Value::Object(ref mut map) = v {
            map.insert("execution_time_native_ms".to_string(), serde_json::Value::Number(serde_json::Number::from(elapsed_ms as u64)));
            return serde_json::to_string(&v).unwrap_or(output);
        }
    }

    output
}
