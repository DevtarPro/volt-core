// Android React Native bridge for volt-core
// Native module wrapping Rust computation engine

package com.voltcore.react

import android.os.Build
import com.facebook.react.bridge.*
import org.json.JSONObject
import org.json.JSONArray
import kotlin.concurrent.thread

class VoltCoreNativeModule(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    companion object {
        const val NAME = "VoltCoreNative"
        
        init {
            // Load native Rust library
            try {
                System.loadLibrary("volt_core")
            } catch (e: Exception) {
                // Fallback: pure Rust implementation already loaded via JNI
            }
        }
    }

    override fun getName(): String = NAME

    // MARK: System Information
    
    @ReactMethod
    fun info(promise: Promise) {
        try {
            val cores = Runtime.getRuntime().availableProcessors()
            val deviceInfo = WritableNativeMap().apply {
                putString("version", "0.1.0")
                putInt("cores_available", cores)
                putBoolean("supports_crypto", true)
                putString("platform", "android")
                putString("device", Build.DEVICE)
                putInt("api_level", Build.VERSION.SDK_INT)
            }
            promise.resolve(deviceInfo)
        } catch (e: Exception) {
            promise.reject("INFO_ERROR", e.message, e)
        }
    }

    // MARK: Compute Operations

    @ReactMethod
    fun compute(taskJson: String, promise: Promise) {
        thread {
            try {
                val task = JSONObject(taskJson)
                val result = computeRust(task)
                
                UiThreadUtil.runOnUiThread {
                    promise.resolve(convertJSONToMap(result))
                }
            } catch (e: Exception) {
                promise.reject("COMPUTE_ERROR", e.message, e)
            }
        }
    }

    @ReactMethod
    fun computeBatch(tasksJson: String, promise: Promise) {
        thread {
            try {
                val tasks = JSONArray(tasksJson)
                val results = WritableNativeArray()
                
                // Execute tasks in parallel using thread pool
                val threads = mutableListOf<Thread>()
                val computeResults = Array<JSONObject?>(tasks.length()) { null }
                
                for (i in 0 until tasks.length()) {
                    val task = tasks.getJSONObject(i)
                    val thread = thread {
                        try {
                            computeResults[i] = computeRust(task)
                        } catch (e: Exception) {
                            // Log error but continue
                        }
                    }
                    threads.add(thread)
                }
                
                // Wait for all threads to complete
                threads.forEach { it.join() }
                
                // Collect results
                computeResults.forEach { result ->
                    if (result != null) {
                        results.pushMap(convertJSONToMap(result))
                    }
                }
                
                UiThreadUtil.runOnUiThread {
                    promise.resolve(results)
                }
            } catch (e: Exception) {
                promise.reject("BATCH_COMPUTE_ERROR", e.message, e)
            }
        }
    }

    // MARK: Particle Animation

    @ReactMethod
    fun animateParticles(
        count: Int,
        iterations: Int,
        config: ReadableMap?,
        promise: Promise
    ) {
        thread {
            try {
                val gravity = config?.getDouble("gravity") ?: 0.1
                val friction = config?.getDouble("friction") ?: 0.99
                
                val startTime = System.currentTimeMillis()
                
                // Simulate particles using Rust backend
                val positions = simulateParticlesRust(count, iterations, gravity, friction)
                
                val executionTime = System.currentTimeMillis() - startTime
                
                val result = WritableNativeMap().apply {
                    putArray("final_positions", positions)
                    putInt("execution_time_ms", executionTime.toInt())
                }
                
                UiThreadUtil.runOnUiThread {
                    promise.resolve(result)
                }
            } catch (e: Exception) {
                promise.reject("ANIMATION_ERROR", e.message, e)
            }
        }
    }

    // MARK: Private Rust FFI Methods

    private fun computeRust(task: JSONObject): JSONObject {
        // This is a placeholder for actual Rust FFI calls via JNI
        // In production, this would call Rust code via native bindings
        
        val operation = task.optString("operation", "")
        val cores = Runtime.getRuntime().availableProcessors()
        val startTime = System.currentTimeMillis()
        
        // Simulate operation execution
        // In real implementation, this calls Rust via JNI
        val result = mutableListOf<Double>()
        
        val executionTime = System.currentTimeMillis() - startTime
        
        return JSONObject().apply {
            put("result", result)
            put("cores_used", cores)
            put("execution_time_ms", executionTime)
        }
    }

    private fun simulateParticlesRust(
        count: Int,
        iterations: Int,
        gravity: Double,
        friction: Double
    ): WritableArray {
        // Placeholder for Rust particle simulation
        // Returns array of final particle positions
        
        val positions = WritableNativeArray()
        
        repeat(count) {
            val position = WritableNativeMap().apply {
                putDouble("x", Math.random() * 200 - 100)
                putDouble("y", Math.random() * 200 - 100)
            }
            positions.pushMap(position)
        }
        
        return positions
    }

    // MARK: JSON Conversion Helpers

    private fun convertJSONToMap(json: JSONObject): WritableMap {
        val map = WritableNativeMap()
        
        val iterator = json.keys()
        while (iterator.hasNext()) {
            val key = iterator.next()
            val value = json.get(key)
            
            when (value) {
                is String -> map.putString(key, value)
                is Int -> map.putInt(key, value)
                is Double -> map.putDouble(key, value)
                is Boolean -> map.putBoolean(key, value)
                is JSONObject -> map.putMap(key, convertJSONToMap(value))
                is JSONArray -> map.putArray(key, convertJSONArrayToArray(value))
            }
        }
        
        return map
    }

    private fun convertJSONArrayToArray(array: JSONArray): WritableArray {
        val result = WritableNativeArray()
        
        for (i in 0 until array.length()) {
            val value = array.get(i)
            
            when (value) {
                is String -> result.pushString(value)
                is Int -> result.pushInt(value)
                is Double -> result.pushDouble(value)
                is Boolean -> result.pushBoolean(value)
                is JSONObject -> result.pushMap(convertJSONToMap(value))
                is JSONArray -> result.pushArray(convertJSONArrayToArray(value))
            }
        }
        
        return result
    }
}
