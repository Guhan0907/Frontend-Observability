import { useState } from 'react'
import { faro, FaroErrorBoundary } from '@grafana/faro-react'
import { CrashChild } from './CrashChild'

function CrashFallback({ resetError }: { resetError: () => void }) {
  return (
    <div className="crash-fallback">
      <h3>Something broke — and Faro caught it</h3>
      <p>The crash was captured with a full component stack and sent to Grafana.</p>
      <button className="btn" onClick={resetError}>
        Reset
      </button>
    </div>
  )
}

export function ErrorsSection() {
  const [showCrashChild, setShowCrashChild] = useState(false)

  // Plain synchronous throw — Faro's global error instrumentation captures it automatically.
  function throwJsError() {
    throw new Error('Payment validation failed')
  }

  // Rejected promise with no .catch — captured via the unhandledrejection listener.
  async function rejectPromise() {
    await Promise.reject(new Error('Unhandled promise rejection: payment gateway timeout'))
  }

  // Mounting this component makes it throw during render, which the
  // FaroErrorBoundary below catches instead of crashing the whole page.
  function triggerRenderCrash() {
    setShowCrashChild(true)
  }

  // Explicit report to Faro, independent of any thrown/rejected error.
  function manualErrorReport() {
    faro.api.pushError(new Error('Manually reported error'))
  }

  return (
    <section className="section section--red">
      <h2>Errors & Exceptions</h2>
      <p className="section-desc">
        Automatic capture of JS errors and React crashes — zero extra code.
      </p>

      <div className="btn-row">
        <button className="btn" onClick={throwJsError}>
          Throw JS Error
        </button>
        <button className="btn" onClick={rejectPromise}>
          Unhandled Promise Rejection
        </button>
        <button className="btn" onClick={triggerRenderCrash}>
          React Render Crash
        </button>
        <button className="btn" onClick={manualErrorReport}>
          Manual Error Report
        </button>
      </div>

      <FaroErrorBoundary
        fallback={(_error, resetError) => (
          <CrashFallback
            resetError={() => {
              setShowCrashChild(false)
              resetError()
            }}
          />
        )}
      >
        {showCrashChild && <CrashChild />}
      </FaroErrorBoundary>
    </section>
  )
}
