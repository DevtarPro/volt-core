import React, { useState, useRef } from 'react'
import { Copy, Play, RotateCcw, ChevronDown } from 'lucide-react'

export default function InteractivePlayground({ 
  examples = [], 
  title = 'Try it out',
  description = ''
}) {
  const [selectedExample, setSelectedExample] = useState(0)
  const [code, setCode] = useState(examples[0]?.code || '')
  const [output, setOutput] = useState('')
  const [isRunning, setIsRunning] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const outputRef = useRef(null)

  const currentExample = examples[selectedExample] || {}

  const handleSelectExample = (index) => {
    setSelectedExample(index)
    setCode(examples[index].code)
    setOutput('')
    setError('')
  }

  const handleRun = async () => {
    setIsRunning(true)
    setError('')
    setOutput('')

    try {
      // Capture console.log output
      const logs = []
      const originalLog = console.log
      console.log = (...args) => {
        logs.push(args.map(arg => 
          typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
        ).join(' '))
      }

      // Execute the code
      const result = await eval(`(async () => {
        ${code}
      })()`)

      console.log = originalLog

      setOutput(logs.join('\n'))
      if (result !== undefined && result !== null) {
        setOutput(prev => prev + (prev ? '\n' : '') + `Result: ${JSON.stringify(result, null, 2)}`)
      }
    } catch (err) {
      console.log = console.log
      setError(err.message)
    } finally {
      setIsRunning(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleReset = () => {
    setCode(currentExample.code)
    setOutput('')
    setError('')
  }

  return (
    <div className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-lg">
      {/* Header */}
      <div className="p-6 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{title}</h3>
        {description && (
          <p className="text-slate-600 dark:text-slate-300 text-sm">{description}</p>
        )}

        {/* Example Selector */}
        {examples.length > 1 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {examples.map((example, index) => (
              <button
                key={index}
                onClick={() => handleSelectExample(index)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedExample === index
                    ? 'bg-blue-500 text-white shadow-md'
                    : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-600'
                }`}
              >
                {example.title}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="grid lg:grid-cols-2 gap-0">
        {/* Editor */}
        <div className="flex flex-col border-r border-slate-200 dark:border-slate-700">
          <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between bg-slate-50 dark:bg-slate-800">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Code</span>
            <div className="flex gap-2">
              <button
                onClick={handleCopy}
                title="Copy code"
                className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-slate-600 dark:text-slate-400 transition-colors"
              >
                <Copy className="w-4 h-4" />
                {copied && <span className="ml-1 text-xs">Copied!</span>}
              </button>
              <button
                onClick={handleReset}
                title="Reset to original"
                className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-slate-600 dark:text-slate-400 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="flex-1 p-4 font-mono text-sm bg-slate-900 text-slate-100 border-none resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
            placeholder="// Write your code here..."
            spellCheck="false"
          />
        </div>

        {/* Output */}
        <div className="flex flex-col bg-slate-50 dark:bg-slate-900">
          <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Output</span>
            <button
              onClick={handleRun}
              disabled={isRunning}
              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-400 text-white rounded-lg font-medium text-sm flex items-center gap-2 transition-colors"
            >
              <Play className="w-4 h-4" />
              {isRunning ? 'Running...' : 'Run Code'}
            </button>
          </div>

          {/* Output Display */}
          <div
            ref={outputRef}
            className="flex-1 p-4 font-mono text-sm overflow-y-auto bg-white dark:bg-slate-950 border-l border-slate-200 dark:border-slate-700"
          >
            {error ? (
              <div className="text-red-600 dark:text-red-400 whitespace-pre-wrap">
                <span className="font-bold">Error:</span> {error}
              </div>
            ) : output ? (
              <div className="text-slate-700 dark:text-slate-300 whitespace-pre-wrap">{output}</div>
            ) : (
              <div className="text-slate-400 dark:text-slate-600">Click "Run Code" to see output...</div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
