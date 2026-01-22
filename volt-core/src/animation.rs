use serde::{Deserialize, Serialize};
use rayon::prelude::*;

#[derive(Debug, Serialize, Deserialize)]
pub struct ParticleConfig {
    pub count: usize,
    pub iterations: usize,
    pub physics: bool,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct Particle {
    pub x: f64,
    pub y: f64,
    pub vx: f64,
    pub vy: f64,
}

/// Animate particles using parallel physics simulation
pub fn animate_particles(config_json: &str, max_threads: usize, is_pro: bool) -> String {
    let config: ParticleConfig = match serde_json::from_str(config_json) {
        Ok(c) => c,
        Err(_) => ParticleConfig {
            count: 1000,
            iterations: 100,
            physics: true,
        },
    };

    let mut particles: Vec<Particle> = (0..config.count)
        .map(|i| Particle {
            x: (i as f64 * 0.1) % 100.0,
            y: ((i as f64 * 0.3) % 100.0),
            vx: (i as f64 * 0.001) - 0.5,
            vy: (i as f64 * 0.002) - 1.0,
        })
        .collect();

    for _ in 0..config.iterations {
        particles = particles
            .into_par_iter()
            .map(|mut p| {
                if config.physics {
                    p.vy += 0.1; // gravity
                    p.vx *= 0.99; // friction
                    p.vy *= 0.99;
                }
                p.x += p.vx;
                p.y += p.vy;

                // Bounce off walls
                if p.x < 0.0 || p.x > 100.0 {
                    p.vx = -p.vx;
                    p.x = p.x.max(0.0).min(100.0);
                }
                if p.y < 0.0 || p.y > 100.0 {
                    p.vy = -p.vy;
                    p.y = p.y.max(0.0).min(100.0);
                }

                p
            })
            .collect();
    }

    let result = serde_json::json!({
        "particles": particles.len(),
        "iterations": config.iterations,
        "physics_enabled": config.physics,
        "cores_used": max_threads,
        "is_pro": is_pro,
        "final_count": particles.len(),
    });

    result.to_string()
}
