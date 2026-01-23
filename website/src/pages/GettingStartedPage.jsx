import React, { useState } from 'react'
import { CheckCircle, AlertCircle, Code2, Zap, Package, Lightbulb } from 'lucide-react'
import InteractivePlayground from '../components/InteractivePlayground'

export default function GettingStartedPage() {
  const [activeTab, setActiveTab] = useState('npm')

  const installationExamples = [
    {
      title: 'Basic Setup',
      code: `// 1. Import volt-core
import { VoltCore } from 'volt-core'

// 2. Create engine instance
const engine = new VoltCore()

// 3. Check system info
console.log(engine.get_info())
// Output: { cores: 4, platform: "web", ... }
`
    },
    {
      title: 'Sort Example',
      code: `import { VoltCore } from 'volt-core'

const engine = new VoltCore()

// Sort large array in parallel
const numbers = Array.from({ length: 1000 }, () => Math.random() * 1000)

const result = engine.compute(JSON.stringify({
  operation: 'sort_parallel',
  data: numbers.slice(0, 100)  // For demo
}))

console.log('Sorted:', JSON.parse(result).result)
`
    },
    {
      title: 'Batch Operations',
      code: `import { VoltCore } from 'volt-core'

const engine = new VoltCore()

// Process multiple tasks in parallel
const tasks = [
  { operation: 'sort_parallel', data: [5, 2, 8, 1, 9] },
  { operation: 'reduce_sum', data: [10, 20, 30] },
  { operation: 'json_parse', data: '{"name":"Volt","speed":"12x"}' }
]

const results = engine.compute_batch(JSON.stringify(tasks))
console.log('Batch results:', results)
`
    }
  ]

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-500 via-blue-600 to-purple-600 p-12 text-white shadow-2xl">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <Zap className="w-8 h-8" />
            <span className="text-sm font-semibold uppercase tracking-widest opacity-90">Getting Started</span>
          </div>
          <h1 className="text-5xl font-bold mb-4">Get Up and Running in 5 Minutes</h1>
          <p className="text-xl opacity-90 max-w-2xl">
            Volt-Core makes parallel computing on the web incredibly simple. Three lines of code and you're 12x faster.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -z-0"></div>
      </div>

      {/* Installation Section */}
      <section className="space-y-8">
        <div>
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">Installation</h2>
          <p className="text-lg text-slate-600 dark:text-slate-300">Choose your package manager and install Volt-Core in seconds.</p>
        </div>

        {/* Package Manager Tabs */}
        <div className="flex gap-4 border-b border-slate-200 dark:border-slate-700">
          {['npm', 'yarn', 'pnpm'].map(pm => (
            <button
              key={pm}
              onClick={() => setActiveTab(pm)}
              className={`pb-4 px-4 font-semibold transition-colors ${
                activeTab === pm
                  ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {pm}
            </button>
          ))}
        </div>

        {/* Installation Commands */}
        <div className="bg-slate-900 dark:bg-slate-950 rounded-xl p-6 text-white font-mono text-lg overflow-x-auto border border-slate-700">
          {activeTab === 'npm' && <span>npm install volt-core</span>}
          {activeTab === 'yarn' && <span>yarn add volt-core</span>}
          {activeTab === 'pnpm' && <span>pnpm add volt-core</span>}
        </div>

        {/* CDN Option */}
        <div className="bg-slate-50 dark:bg-slate-800 border-l-4 border-blue-500 p-6 rounded-lg">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
            <Package className="w-5 h-5 text-blue-500" />
            CDN Installation
          </h3>
          <p className="text-slate-600 dark:text-slate-300 mb-4">
            No build step needed? Use the CDN version:
          </p>
          <div className="bg-slate-900 dark:bg-slate-950 rounded p-4 text-white font-mono text-sm overflow-x-auto">
            &lt;script src="https://cdn.jsdelivr.net/npm/volt-core/dist/volt_core.js"&gt;&lt;/script&gt;
          </div>
        </div>
      </section>

      {/* Your First Program */}
      <section className="space-y-8">
        <div>
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">Your First Program</h2>
          <p className="text-lg text-slate-600 dark:text-slate-300">
            Create and run your first Volt-Core program in the interactive editor below.
          </p>
        </div>

        <InteractivePlayground 
          examples={installationExamples}
          title="Interactive Editor"
          description="Modify the code and click 'Run Code' to see the results instantly."
        />
      </section>

      {/* Key Concepts */}
      <section className="space-y-8">
        <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Key Concepts</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* VoltCore Engine */}
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-8 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">VoltCore Engine</h3>
            <p className="text-slate-600 dark:text-slate-300 mb-4">
              The main class that manages parallel computation. One instance can handle all your tasks.
            </p>
            <code className="text-sm bg-slate-100 dark:bg-slate-900 p-3 rounded text-slate-900 dark:text-slate-100 font-mono block">
              const engine = new VoltCore()
            </code>
          </div>

          {/* Operations */}
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-8 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mb-4">
              <Code2 className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">20+ Operations</h3>
            <p className="text-slate-600 dark:text-slate-300 mb-4">
              Volt-Core includes 20+ pre-built operations like sort, reduce, blur, FFT, and more.
            </p>
            <code className="text-sm bg-slate-100 dark:bg-slate-900 p-3 rounded text-slate-900 dark:text-slate-100 font-mono block">
              operation: 'sort_parallel'
            </code>
          </div>

          {/* JSON Interface */}
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-8 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mb-4">
              <Lightbulb className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">JSON-Based API</h3>
            <p className="text-slate-600 dark:text-slate-300 mb-4">
              Pass tasks as JSON, get results as JSON. Simple, language-agnostic, and predictable.
            </p>
            <code className="text-sm bg-slate-100 dark:bg-slate-900 p-3 rounded text-slate-900 dark:text-slate-100 font-mono block break-words">
              compute(JSON.stringify(task))
            </code>
          </div>

          {/* Parallel Execution */}
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-8 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Parallel Execution</h3>
            <p className="text-slate-600 dark:text-slate-300 mb-4">
              Automatically distributes work across all CPU cores. 4-15x speedups are typical.
            </p>
            <code className="text-sm bg-slate-100 dark:bg-slate-900 p-3 rounded text-slate-900 dark:text-slate-100 font-mono block">
              compute_batch([...])
            </code>
          </div>
        </div>
      </section>

      {/* Common Setup Issues */}
      <section className="space-y-8">
        <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Troubleshooting</h2>

        <div className="space-y-4">
          {[
            {
              issue: 'Module not found error',
              solution: 'Make sure you ran `npm install volt-core` first, and that your bundler (Vite, Webpack, etc.) is properly configured for WASM modules.'
            },
            {
              issue: 'Workers not available',
              solution: 'Volt-Core requires Web Workers support. Check your browser version (Chrome 57+, Firefox 52+, Safari 11+).'
            },
            {
              issue: 'Slow performance',
              solution: 'Large operations (1M+ items) may be limited by your browser. Consider splitting into batch operations using `compute_batch()`.'
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-400 rounded-lg p-6">
              <h3 className="font-bold text-amber-900 dark:text-amber-200 flex items-center gap-2 mb-2">
                <AlertCircle className="w-5 h-5" />
                {item.issue}
              </h3>
              <p className="text-amber-800 dark:text-amber-100">{item.solution}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Next Steps */}
      <section className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-slate-800 dark:to-slate-900 rounded-2xl p-12 border border-slate-200 dark:border-slate-700">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">What's Next?</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: 'Explore Operations',
              description: 'Learn about all 20+ available operations in the API Reference.'
            },
            {
              title: 'Real-World Examples',
              description: 'See how to use Volt-Core for photo editing, analytics, and more.'
            },
            {
              title: 'Performance Tips',
              description: 'Optimize your code with best practices and benchmarking.'
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-800 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                <h3 className="font-bold text-slate-900 dark:text-white">{item.title}</h3>
              </div>
              <p className="text-slate-600 dark:text-slate-300 text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
