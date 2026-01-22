use napi::bindgen_prelude::*;
use napi_derive::napi;
use once_cell::sync::OnceCell;
use std::sync::Arc;

// assume volt-core exposes a simple JSON-based API: VoltCore::new(cores), .info_json(), .compute_json(task)
use volt_core::VoltCore;

static GLOBAL: OnceCell<Arc<VoltCore>> = OnceCell::new();

fn get_or_init(_cores: Option<u32>) -> Arc<VoltCore> {
    GLOBAL.get_or_init(|| {
        Arc::new(VoltCore::new())
    }).clone()
}

#[napi]
pub fn init_pool(cores: Option<u32>) -> Result<()> {
    let _ = get_or_init(cores);
    Ok(())
}

#[napi]
pub fn info_json() -> Result<String> {
    let vc = get_or_init(None);
    // VoltCore::get_info returns JSON string
    Ok(vc.get_info())
}

#[napi]
pub fn compute_json(task_json: String) -> Result<String> {
    let vc = get_or_init(None);
    let res = vc.compute(&task_json);
    Ok(res)
}

#[napi]
pub fn compute_batch_json(tasks_json: String) -> Result<String> {
    let vc = get_or_init(None);
    let res = vc.compute_batch(&tasks_json);
    Ok(res)
}

#[napi]
pub fn get_number_of_cores() -> Result<u32> {
    Ok(volt_core::enhanced_features::DeviceInfo::get_number_of_cores() as u32)
}

#[napi]
pub fn get_device_info() -> Result<String> {
    Ok(volt_core::enhanced_features::DeviceInfo::get_as_json())
}

#[napi]
pub fn compare_faces_json(reference: Vec<f64>, captured: Vec<f64>, name: Option<String>) -> Result<String> {
    // Call into enhanced features face recognition engine
    let result = volt_core::enhanced_features::FaceRecognitionEngine::compare_faces(
        &reference,
        &captured,
        name,
    );
    match serde_json::to_string(&result) {
        Ok(s) => Ok(s),
        Err(e) => Err(Error::from_reason(format!("Serialization error: {}", e))),
    }
}
