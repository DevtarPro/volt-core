use criterion::{black_box, criterion_group, criterion_main, Criterion};
use volt_core::{VoltCore, ComputeTask};

fn bench_sort(c: &mut Criterion) {
    let vc = VoltCore::new();
    let data: Vec<f64> = (0..1000).map(|i| (i * 7 % 1000) as f64).collect();

    c.bench_function("sort_parallel_1k", |b| {
        b.iter(|| {
            let task = ComputeTask {
                operation: "sort_parallel".to_string(),
                data: black_box(data.clone()),
                width: None,
                height: None,
                iterations: None,
                params: None,
            };
            vc.compute(&serde_json::to_string(&task).unwrap())
        })
    });
}

fn bench_matrix_multiply(c: &mut Criterion) {
    let vc = VoltCore::new();
    let data: Vec<f64> = (0..10000).map(|i| i as f64).collect();

    c.bench_function("matrix_multiply_100x100", |b| {
        b.iter(|| {
            let task = ComputeTask {
                operation: "matrix_multiply".to_string(),
                data: black_box(data.clone()),
                width: Some(100),
                height: Some(100),
                iterations: None,
                params: None,
            };
            vc.compute(&serde_json::to_string(&task).unwrap())
        })
    });
}

fn bench_json_parse(c: &mut Criterion) {
    let vc = VoltCore::new();
    let data: Vec<f64> = (0..10000).map(|i| i as f64).collect();

    c.bench_function("json_parse_10k", |b| {
        b.iter(|| {
            let task = ComputeTask {
                operation: "json_parse".to_string(),
                data: black_box(data.clone()),
                width: None,
                height: None,
                iterations: None,
                params: None,
            };
            vc.compute(&serde_json::to_string(&task).unwrap())
        })
    });
}

fn bench_reduce_sum(c: &mut Criterion) {
    let vc = VoltCore::new();
    let data: Vec<f64> = (0..100000).map(|i| i as f64).collect();

    c.bench_function("reduce_sum_100k", |b| {
        b.iter(|| {
            let task = ComputeTask {
                operation: "reduce_sum".to_string(),
                data: black_box(data.clone()),
                width: None,
                height: None,
                iterations: None,
                params: None,
            };
            vc.compute(&serde_json::to_string(&task).unwrap())
        })
    });
}

fn bench_generic_cpu(c: &mut Criterion) {
    let vc = VoltCore::new();
    let data: Vec<f64> = (0..1000).map(|i| i as f64).collect();

    c.bench_function("generic_cpu_1k_100iter", |b| {
        b.iter(|| {
            let task = ComputeTask {
                operation: "generic_cpu".to_string(),
                data: black_box(data.clone()),
                width: None,
                height: None,
                iterations: Some(100),
                params: None,
            };
            vc.compute(&serde_json::to_string(&task).unwrap())
        })
    });
}

fn bench_batch_compute(c: &mut Criterion) {
    let vc = VoltCore::new();
    let data: Vec<f64> = (0..1000).map(|i| i as f64).collect();

    c.bench_function("batch_compute_3_tasks", |b| {
        b.iter(|| {
            let tasks = vec![
                ComputeTask {
                    operation: "sort_parallel".to_string(),
                    data: black_box(data.clone()),
                    width: None,
                    height: None,
                    iterations: None,
                    params: None,
                },
                ComputeTask {
                    operation: "reduce_sum".to_string(),
                    data: black_box(data.clone()),
                    width: None,
                    height: None,
                    iterations: None,
                    params: None,
                },
                ComputeTask {
                    operation: "json_parse".to_string(),
                    data: black_box(data.clone()),
                    width: None,
                    height: None,
                    iterations: None,
                    params: None,
                },
            ];
            vc.compute_batch(&serde_json::to_string(&tasks).unwrap())
        })
    });
}

criterion_group!(
    benches,
    bench_sort,
    bench_matrix_multiply,
    bench_json_parse,
    bench_reduce_sum,
    bench_generic_cpu,
    bench_batch_compute
);
criterion_main!(benches);
