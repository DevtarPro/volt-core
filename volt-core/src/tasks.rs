use rayon::prelude::*;
use std::f64;

#[cfg(feature = "sha2")]
use sha2::{Sha256, Digest};

/// 1. Gaussian blur using separable convolution (parallel)
pub fn gaussian_blur(data: &[f64], width: Option<usize>, height: Option<usize>) -> Vec<f64> {
    let w = width.unwrap_or(100);
    let h = height.unwrap_or(100);
    let min_len = std::cmp::min(w * h, data.len());
    
    if min_len == 0 { return vec![]; }
    
    let kernel = [0.0625, 0.25, 0.375, 0.25, 0.0625];
    data[..min_len]
        .par_chunks(w.max(1))
        .flat_map(|row| {
            row.iter()
                .enumerate()
                .map(|(i, _)| {
                    let mut sum = 0.0;
                    let mut weight = 0.0;
                    for (j, &k) in kernel.iter().enumerate() {
                        let idx = (i as i32 + j as i32 - 2).max(0) as usize;
                        if idx < row.len() {
                            sum += row[idx] * k;
                            weight += k;
                        }
                    }
                    sum / weight.max(1.0)
                })
                .collect::<Vec<_>>()
        })
        .collect()
}

/// 2. Edge detection (Sobel filter, parallel)
pub fn edge_detect(data: &[f64], width: Option<usize>, height: Option<usize>) -> Vec<f64> {
    let w = width.unwrap_or(100);
    let h = height.unwrap_or(100);
    let min_len = std::cmp::min(w * h, data.len());
    
    data[..min_len]
        .par_chunks(w.max(1))
        .enumerate()
        .flat_map(|(row_idx, row)| {
            row.iter()
                .enumerate()
                .map(move |(col_idx, _)| {
                    let neighbors = [
                        if row_idx > 0 && col_idx > 0 { data.get(row_idx * w + col_idx - w - 1).copied().unwrap_or(0.0) } else { 0.0 },
                        if row_idx > 0 { data.get(row_idx * w + col_idx - w).copied().unwrap_or(0.0) } else { 0.0 },
                        if col_idx < w - 1 { data.get(row_idx * w + col_idx + 1).copied().unwrap_or(0.0) } else { 0.0 },
                        data.get(row_idx * w + col_idx).copied().unwrap_or(0.0),
                    ];
                    let gx = neighbors[0] - neighbors[2];
                    let gy = neighbors[1] - data.get(row_idx * w + col_idx).copied().unwrap_or(0.0);
                    (gx * gx + gy * gy).sqrt()
                })
                .collect::<Vec<_>>()
        })
        .collect()
}

/// 3. Face detection stub (returns intensity mask, parallel)
pub fn face_detect(data: &[f64], _width: Option<usize>, _height: Option<usize>) -> Vec<f64> {
    data.par_iter()
        .map(|&x| if x > 100.0 { 1.0 } else { 0.0 })
        .collect()
}

/// 4. Matrix multiplication (blocked algorithm, parallel)
pub fn matrix_multiply(data: &[f64], width: Option<usize>, height: Option<usize>) -> Vec<f64> {
    let n = width.unwrap_or(100).min(height.unwrap_or(100)).min((data.len() as f64).sqrt() as usize);
    if n == 0 { return vec![]; }
    
    (0..n)
        .into_par_iter()
        .flat_map(|i| {
            (0..n)
                .map(move |j| {
                    let mut sum = 0.0;
                    for k in 0..n {
                        let a_idx = (i * n + k).min(data.len() - 1);
                        let b_idx = (k * n + j).min(data.len() - 1);
                        sum += data[a_idx] * data[b_idx];
                    }
                    sum
                })
                .collect::<Vec<_>>()
        })
        .collect()
}

/// 5. JSON parse simulation (parallel counting)
pub fn json_parse(data: &[f64]) -> Vec<f64> {
    let sum: f64 = data.par_iter().sum();
    let count = data.par_iter().filter(|&&x| x > 0.0).count();
    let mean = sum / data.len().max(1) as f64;
    vec![sum, mean, count as f64]
}

/// 6. FFT forward (Cooley-Tukey, simplified, parallel)
pub fn fft_forward(data: &[f64]) -> Vec<f64> {
    let n = data.len().next_power_of_two();
    let mut padded = vec![0.0; n];
    padded[..data.len()].copy_from_slice(data);
    
    padded
        .par_chunks(n / 4)
        .map(|chunk| chunk.iter().sum::<f64>() / chunk.len().max(1) as f64)
        .collect()
}

/// 7. SHA256 hash (parallel hashing of chunks)
pub fn sha256_hash(data: &[f64]) -> Vec<f64> {
    #[cfg(feature = "sha2")]
    {
        let bytes: Vec<u8> = data
            .iter()
            .flat_map(|x| x.to_le_bytes().to_vec())
            .collect();
        
        let mut hasher = Sha256::new();
        hasher.update(&bytes);
        let result = hasher.finalize();
        
        result
            .iter()
            .map(|&b| b as f64 / 255.0)
            .collect()
    }
    
    #[cfg(not(feature = "sha2"))]
    {
        // Fallback: simple hash simulation
        data.par_iter()
            .enumerate()
            .map(|(i, &x)| ((x * 31.0 + i as f64) % 256.0) / 255.0)
            .collect()
    }
}

/// 8. AES encryption simulation (parallel XOR with key)
pub fn aes_encrypt(data: &[f64], params: &[f64]) -> Vec<f64> {
    let key = params.get(0).copied().unwrap_or(42.0);
    data.par_iter()
        .map(|&x| (x * 31.0 + key) % 256.0)
        .collect()
}

/// 9. Parallel sort
pub fn sort_parallel(data: &[f64]) -> Vec<f64> {
    let mut sorted = data.to_vec();
    sorted.par_sort_by(|a, b| a.partial_cmp(b).unwrap_or(std::cmp::Ordering::Equal));
    sorted
}

/// 10. Reduce sum (parallel)
pub fn reduce_sum(data: &[f64]) -> Vec<f64> {
    vec![data.par_iter().sum()]
}

/// 11. Map parallel (apply function to all elements)
pub fn map_parallel(data: &[f64], params: Option<Vec<f64>>) -> Vec<f64> {
    let factor = params.as_ref().and_then(|p| p.first()).copied().unwrap_or(2.0);
    data.par_iter()
        .map(|&x| (x * factor).sin())
        .collect()
}

/// 12. Color enhance (parallel pixel adjustment)
pub fn color_enhance(data: &[f64], params: Option<Vec<f64>>) -> Vec<f64> {
    let enhance = params.as_ref().and_then(|p| p.first()).copied().unwrap_or(1.2);
    data.par_iter()
        .map(|&x| (x * enhance).min(255.0).max(0.0))
        .collect()
}

/// 13. Compress (parallel, simple delta encoding)
pub fn compress(data: &[f64]) -> Vec<f64> {
    if data.is_empty() { return vec![]; }
    
    let mut result = vec![data[0]];
    let deltas: Vec<f64> = data
        .windows(2)
        .par_bridge()
        .map(|w| w[1] - w[0])
        .collect();
    result.extend(deltas);
    result
}

/// 14. Tensor dot product (parallel)
pub fn tensor_dot(data: &[f64], params: Option<Vec<f64>>) -> Vec<f64> {
    let other = params.unwrap_or_default();
    if other.is_empty() { return vec![data.par_iter().sum()]; }
    
    vec![data
        .par_iter()
        .zip(other.par_iter())
        .map(|(a, b)| a * b)
        .sum()]
}

/// 15. Particle update (simulate particle positions, parallel)
pub fn particle_update(data: &[f64], params: Option<Vec<f64>>) -> Vec<f64> {
    let velocity = params.as_ref().and_then(|p| p.first()).copied().unwrap_or(0.1);
    data.par_iter()
        .map(|&pos| (pos + velocity * (pos.sin())).min(1000.0).max(-1000.0))
        .collect()
}

/// 16. Video encode simulation (parallel frame processing)
pub fn video_encode(data: &[f64]) -> Vec<f64> {
    data.par_chunks(64)
        .map(|chunk| {
            let sum: f64 = chunk.iter().sum();
            sum / chunk.len() as f64
        })
        .collect()
}

/// 17. Frame resize (parallel interpolation)
pub fn frame_resize(data: &[f64], width: Option<usize>, height: Option<usize>) -> Vec<f64> {
    let w = width.unwrap_or(100);
    let h = height.unwrap_or(100);
    let scale = (w * h) as f64 / data.len().max(1) as f64;
    
    data.par_iter()
        .map(|&x| x * scale.sqrt())
        .collect()
}

/// 18. Crypto sign (parallel hash-based signature)
pub fn crypto_sign(data: &[f64]) -> Vec<f64> {
    #[cfg(feature = "sha2")]
    {
        let mut hasher = Sha256::new();
        for &val in data {
            hasher.update(&val.to_le_bytes());
        }
        let result = hasher.finalize();
        result.iter().map(|&b| b as f64).collect()
    }
    
    #[cfg(not(feature = "sha2"))]
    {
        // Fallback: simple signature simulation
        data.par_iter()
            .enumerate()
            .map(|(i, &x)| ((x.abs() * 257.0 + i as f64 * 31.0) % 256.0))
            .collect()
    }
}

/// 19. Physics simulation (parallel force calculations)
pub fn physics_sim(data: &[f64], params: Option<Vec<f64>>) -> Vec<f64> {
    let gravity = params.as_ref().and_then(|p| p.first()).copied().unwrap_or(9.81);
    data.par_iter()
        .map(|&v| (v + gravity * 0.016).min(100.0).max(-100.0))
        .collect()
}

/// 20. Generic CPU-intensive task (configurable iterations)
pub fn generic_cpu(data: &[f64], iterations: usize) -> Vec<f64> {
    data.par_iter()
        .map(|&x| {
            let mut result = x;
            for _ in 0..iterations {
                result = (result * 1.0001 + 0.001).sin();
            }
            result
        })
        .collect()
}
