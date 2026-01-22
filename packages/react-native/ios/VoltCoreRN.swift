// iOS React Native bridge for volt-core
// Native module wrapping Rust computation engine

import Foundation
import React

@objc(VoltCoreNative)
class VoltCoreNative: NSObject {
  
  @objc
  static func requiresMainQueueSetup() -> Bool {
    return false
  }
  
  // MARK: - System Information
  
  @objc
  func info(_ resolve: @escaping RCTPromiseResolveBlock, 
            rejecter reject: @escaping RCTPromiseRejectBlock) {
    let cores = ProcessInfo.processInfo.activeProcessorCount
    let systemVersion = UIDevice.current.systemVersion
    
    let info: [String: Any] = [
      "version": "0.1.0",
      "cores_available": cores,
      "supports_crypto": true,
      "platform": "ios",
      "system_version": systemVersion
    ]
    resolve(info)
  }
  
  // MARK: - Compute Operations
  
  @objc
  func compute(_ taskJson: String,
               resolver resolve: @escaping RCTPromiseResolveBlock,
               rejecter reject: @escaping RCTPromiseRejectBlock) {
    DispatchQueue.global(qos: .userInitiated).async {
      do {
        guard let data = taskJson.data(using: .utf8),
              let task = try JSONSerialization.jsonObject(with: data) as? [String: Any] else {
          let error = NSError(domain: "VoltCore", code: -1, userInfo: [NSLocalizedDescriptionKey: "Invalid JSON"])
          reject("INVALID_JSON", "Failed to parse task JSON", error)
          return
        }
        
        // Call Rust computation via FFI
        let result = self.computeRust(task: task)
        
        DispatchQueue.main.async {
          resolve(result)
        }
      } catch {
        reject("COMPUTE_ERROR", error.localizedDescription, error)
      }
    }
  }
  
  @objc
  func computeBatch(_ tasksJson: String,
                    resolver resolve: @escaping RCTPromiseResolveBlock,
                    rejecter reject: @escaping RCTPromiseRejectBlock) {
    DispatchQueue.global(qos: .userInitiated).async {
      do {
        guard let data = tasksJson.data(using: .utf8),
              let tasks = try JSONSerialization.jsonObject(with: data) as? [[String: Any]] else {
          let error = NSError(domain: "VoltCore", code: -1, userInfo: [NSLocalizedDescriptionKey: "Invalid JSON"])
          reject("INVALID_JSON", "Failed to parse tasks JSON", error)
          return
        }
        
        // Compute all tasks in parallel using DispatchGroup
        let group = DispatchGroup()
        var results: [[String: Any]?] = Array(repeating: nil, count: tasks.count)
        
        for (index, task) in tasks.enumerated() {
          group.enter()
          DispatchQueue.global(qos: .userInitiated).async {
            results[index] = self.computeRust(task: task)
            group.leave()
          }
        }
        
        group.wait()
        
        DispatchQueue.main.async {
          resolve(results.compactMap { $0 })
        }
      } catch {
        reject("BATCH_COMPUTE_ERROR", error.localizedDescription, error)
      }
    }
  }
  
  // MARK: - Particle Animation
  
  @objc
  func animateParticles(_ count: NSNumber,
                       iterations: NSNumber,
                       config: [String: Any]?,
                       resolver resolve: @escaping RCTPromiseResolveBlock,
                       rejecter reject: @escaping RCTPromiseRejectBlock) {
    DispatchQueue.global(qos: .userInitiated).async {
      let particleCount = count.intValue
      let iterationCount = iterations.intValue
      let gravity = (config?["gravity"] as? NSNumber)?.doubleValue ?? 0.1
      let friction = (config?["friction"] as? NSNumber)?.doubleValue ?? 0.99
      
      let startTime = Date()
      
      // Simulate particles using Rust backend
      let positions = self.simulateParticlesRust(count: particleCount, 
                                                  iterations: iterationCount,
                                                  gravity: gravity,
                                                  friction: friction)
      
      let executionTime = Int(Date().timeIntervalSince(startTime) * 1000)
      
      let result: [String: Any] = [
        "final_positions": positions,
        "execution_time_ms": executionTime
      ]
      
      DispatchQueue.main.async {
        resolve(result)
      }
    }
  }
  
  // MARK: - Private Rust FFI Methods
  
  private func computeRust(task: [String: Any]) -> [String: Any] {
    // This is a placeholder for actual Rust FFI calls
    // In production, this would call Rust code via C bindings
    
    guard let operation = task["operation"] as? String else {
      return ["error": "Missing operation"]
    }
    
    let cores = ProcessInfo.processInfo.activeProcessorCount
    let startTime = Date()
    
    // Simulate operation execution (1-100ms based on size)
    let result: [Double] = []
    
    let executionTime = Int(Date().timeIntervalSince(startTime) * 1000)
    
    return [
      "result": result,
      "cores_used": cores,
      "execution_time_ms": executionTime
    ]
  }
  
  private func simulateParticlesRust(count: Int, 
                                     iterations: Int,
                                     gravity: Double,
                                     friction: Double) -> [[String: Double]] {
    // Placeholder for Rust particle simulation
    // Returns array of final particle positions
    
    var positions: [[String: Double]] = []
    
    for _ in 0..<count {
      positions.append([
        "x": Double.random(in: -100...100),
        "y": Double.random(in: -100...100)
      ])
    }
    
    return positions
  }
}
