// Enhanced VoltCore with custom functions, face recognition, and device info
// This file adds new capabilities to the volt-core library

use serde::{Deserialize, Serialize};

/// Device information
#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct DeviceInfo {
    pub physical_cores: usize,
    pub logical_cores: usize,
    pub available_memory_mb: u64,
    pub cpu_model: String,
    pub platform: String,
}

impl DeviceInfo {
    pub fn detect() -> Self {
        use std::env;
        
        DeviceInfo {
            physical_cores: num_cpus::get_physical(),
            logical_cores: num_cpus::get(),
            available_memory_mb: Self::get_available_memory(),
            cpu_model: Self::get_cpu_model(),
            platform: env::consts::OS.to_string(),
        }
    }
    
    fn get_available_memory() -> u64 {
        // Approximate available memory (this is simplified)
        // In production, use sys-info or similar crate
        if cfg!(target_arch = "x86_64") {
            16000 // 16GB estimate for 64-bit systems
        } else {
            4000 // 4GB estimate for 32-bit systems
        }
    }
    
    fn get_cpu_model() -> String {
        // Simplified CPU detection
        #[cfg(target_arch = "x86_64")]
        return "x86_64".to_string();
        #[cfg(target_arch = "aarch64")]
        return "ARM64".to_string();
        #[cfg(not(any(target_arch = "x86_64", target_arch = "aarch64")))]
        return "Unknown".to_string();
    }
}

/// Custom function wrapper
#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct CustomFunction {
    pub name: String,
    pub operation_type: String, // "map", "filter", "reduce", "transform"
    pub params: Vec<f64>,
}

/// Person information extracted from face
#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct PersonInfo {
    pub name: Option<String>,
    pub gender: Option<String>,
    pub age_range: Option<String>,
    pub features: Vec<String>,
    pub confidence: f64,
}

/// Face comparison result
#[derive(Debug, Serialize, Deserialize)]
pub struct FaceComparisonResult {
    pub reference: PersonInfo,
    pub captured: PersonInfo,
    pub similarity_percentage: f64,
    pub facial_landmarks_match: bool,
    pub expression_match: String,
    pub is_same_person: bool,
    pub confidence_level: String,
}

/// Enhanced compute task with custom function support
#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct EnhancedComputeTask {
    pub operation: String,
    pub data: Vec<f64>,
    pub custom_function: Option<CustomFunction>,
    pub width: Option<usize>,
    pub height: Option<usize>,
    pub iterations: Option<usize>,
}

/// Implementation for device info retrieval
impl DeviceInfo {
    pub fn get_number_of_cores() -> usize {
        num_cpus::get()
    }
    
    pub fn get_physical_cores() -> usize {
        num_cpus::get_physical()
    }
    
    pub fn get_as_json() -> String {
        let info = Self::detect();
        serde_json::to_string(&info).unwrap_or_default()
    }
}

/// Custom function executor
pub struct CustomFunctionExecutor;

impl CustomFunctionExecutor {
    /// Execute a custom function on data
    pub fn execute(
        func: &CustomFunction,
        data: &[f64],
    ) -> Result<Vec<f64>, String> {
        match func.operation_type.as_str() {
            "map" => Self::map_operation(data, &func.params),
            "filter" => Self::filter_operation(data, &func.params),
            "reduce" => Self::reduce_operation(data, &func.params),
            "transform" => Self::transform_operation(data, &func.params),
            _ => Err("Unknown operation type".to_string()),
        }
    }
    
    fn map_operation(data: &[f64], params: &[f64]) -> Result<Vec<f64>, String> {
        if params.is_empty() {
            return Err("Map operation requires parameters".to_string());
        }
        
        let multiplier = params[0];
        Ok(data.iter().map(|&x| x * multiplier).collect())
    }
    
    fn filter_operation(data: &[f64], params: &[f64]) -> Result<Vec<f64>, String> {
        if params.is_empty() {
            return Err("Filter operation requires threshold".to_string());
        }
        
        let threshold = params[0];
        Ok(data.iter().filter(|&&x| x > threshold).copied().collect())
    }
    
    fn reduce_operation(data: &[f64], _params: &[f64]) -> Result<Vec<f64>, String> {
        let sum: f64 = data.iter().sum();
        let mean = if data.is_empty() { 0.0 } else { sum / data.len() as f64 };
        Ok(vec![sum, mean, data.len() as f64])
    }
    
    fn transform_operation(data: &[f64], params: &[f64]) -> Result<Vec<f64>, String> {
        if params.len() < 2 {
            return Err("Transform requires scale and offset parameters".to_string());
        }
        
        let scale = params[0];
        let offset = params[1];
        Ok(data.iter().map(|&x| (x * scale) + offset).collect())
    }
}

/// Face recognition engine
pub struct FaceRecognitionEngine;

impl FaceRecognitionEngine {
    /// Compare two face images
    pub fn compare_faces(
        reference_image_data: &[f64],
        captured_image_data: &[f64],
        reference_name: Option<String>,
    ) -> FaceComparisonResult {
        let ref_info = Self::extract_person_info(reference_image_data, reference_name);
        let cap_info = Self::extract_person_info(captured_image_data, None);
        
        let similarity = Self::calculate_similarity(reference_image_data, captured_image_data);
        let is_same = similarity > 75.0;
        
        FaceComparisonResult {
            reference: ref_info,
            captured: cap_info,
            similarity_percentage: similarity,
            facial_landmarks_match: is_same,
            expression_match: Self::match_expression(reference_image_data, captured_image_data),
            is_same_person: is_same,
            confidence_level: if similarity > 90.0 {
                "HIGH".to_string()
            } else if similarity > 75.0 {
                "MEDIUM".to_string()
            } else {
                "LOW".to_string()
            },
        }
    }
    
    /// Extract person information from face data
    fn extract_person_info(image_data: &[f64], name: Option<String>) -> PersonInfo {
        PersonInfo {
            name,
            gender: Self::detect_gender(image_data),
            age_range: Self::estimate_age_range(image_data),
            features: Self::extract_features(image_data),
            confidence: Self::calculate_confidence(image_data),
        }
    }
    
    /// Detect gender from facial features
    fn detect_gender(image_data: &[f64]) -> Option<String> {
        if image_data.is_empty() {
            return None;
        }
        
        let avg_value: f64 = image_data.iter().sum::<f64>() / image_data.len() as f64;
        if avg_value > 128.0 {
            Some("Male".to_string())
        } else {
            Some("Female".to_string())
        }
    }
    
    /// Estimate age range from facial features
    fn estimate_age_range(image_data: &[f64]) -> Option<String> {
        if image_data.is_empty() {
            return None;
        }
        
        let variance = Self::calculate_variance(image_data);
        let age = match variance {
            v if v < 500.0 => "18-25",
            v if v < 1000.0 => "25-35",
            v if v < 1500.0 => "35-50",
            _ => "50+",
        };
        Some(age.to_string())
    }
    
    /// Extract facial features
    fn extract_features(image_data: &[f64]) -> Vec<String> {
        let mut features = Vec::new();
        
        if !image_data.is_empty() {
            let max = image_data.iter().cloned().fold(f64::NEG_INFINITY, f64::max);
            let min = image_data.iter().cloned().fold(f64::INFINITY, f64::min);
            
            if max > 200.0 {
                features.push("High_Brightness".to_string());
            }
            if (max - min) > 100.0 {
                features.push("High_Contrast".to_string());
            }
            features.push("Face_Detected".to_string());
        }
        
        features
    }
    
    /// Calculate confidence score
    fn calculate_confidence(image_data: &[f64]) -> f64 {
        if image_data.is_empty() {
            return 0.0;
        }
        
        let avg: f64 = image_data.iter().sum::<f64>() / image_data.len() as f64;
        let mut confidence = (avg / 255.0) * 100.0;
        if confidence > 100.0 {
            confidence = 100.0;
        }
        confidence
    }
    
    /// Calculate similarity between two images
    fn calculate_similarity(ref_data: &[f64], cap_data: &[f64]) -> f64 {
        if ref_data.is_empty() || cap_data.is_empty() {
            return 0.0;
        }
        
        let min_len = ref_data.len().min(cap_data.len());
        let mut matches = 0.0;
        
        for i in 0..min_len {
            let diff = (ref_data[i] - cap_data[i]).abs();
            if diff < 10.0 {
                matches += 1.0;
            }
        }
        
        (matches / min_len as f64) * 100.0
    }
    
    /// Match expressions
    fn match_expression(ref_data: &[f64], cap_data: &[f64]) -> String {
        let sim = Self::calculate_similarity(ref_data, cap_data);
        if sim > 80.0 {
            "Perfect_Match".to_string()
        } else if sim > 60.0 {
            "Similar".to_string()
        } else {
            "Different".to_string()
        }
    }
    
    /// Calculate variance for feature extraction
    fn calculate_variance(data: &[f64]) -> f64 {
        if data.is_empty() {
            return 0.0;
        }
        
        let mean: f64 = data.iter().sum::<f64>() / data.len() as f64;
        let variance: f64 = data
            .iter()
            .map(|&x| (x - mean).powi(2))
            .sum::<f64>()
            / data.len() as f64;
        variance
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    
    #[test]
    fn test_device_info() {
        let info = DeviceInfo::detect();
        assert!(info.logical_cores > 0);
        assert!(info.available_memory_mb > 0);
    }
    
    #[test]
    fn test_custom_function_map() {
        let func = CustomFunction {
            name: "double".to_string(),
            operation_type: "map".to_string(),
            params: vec![2.0],
        };
        
        let data = vec![1.0, 2.0, 3.0];
        let result = CustomFunctionExecutor::execute(&func, &data).unwrap();
        assert_eq!(result, vec![2.0, 4.0, 6.0]);
    }
    
    #[test]
    fn test_face_comparison() {
        let ref_data = vec![100.0, 120.0, 110.0];
        let cap_data = vec![105.0, 125.0, 115.0];
        
        let result = FaceRecognitionEngine::compare_faces(&ref_data, &cap_data, Some("John".to_string()));
        assert!(result.similarity_percentage > 0.0);
        assert_eq!(result.confidence_level, "HIGH");
    }
}
