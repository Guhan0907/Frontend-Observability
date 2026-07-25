import { useState } from 'react'

type CallStatus = 'idle' | 'loading' | 'success' | 'error'

const RESULT_DISPLAY_MS = 2500

function useApiCall() {
  const [status, setStatus] = useState<CallStatus>('idle')

  async function run(fn: () => Promise<Response>) {
    setStatus('loading')
    try {
      const res = await fn()
      setStatus(res.ok ? 'success' : 'error')
    } catch {
      setStatus('error')
    } finally {
      setTimeout(() => setStatus('idle'), RESULT_DISPLAY_MS)
    }
  }

  return { status, run }
}

function StatusPill({ status, labels }: { status: CallStatus; labels: { success: string; error: string } }) {
  if (status === 'idle') return null
  if (status === 'loading') return <span className="status-pill status-pill--loading">Calling...</span>
  if (status === 'success') return <span className="status-pill status-pill--success">{labels.success}</span>
  return <span className="status-pill status-pill--error">{labels.error}</span>
}

export function TracesSection() {
  const fast = useApiCall()
  const slow = useApiCall()
  const broken = useApiCall()

  // Known-good external API — fast round trip, ~100-200ms trace span.
  const callFast = () => fast.run(() => fetch('https://jsonplaceholder.typicode.com/todos/1'))

  // Local mock endpoint (Vite dev middleware) that delays 3s before responding.
  const callSlow = () => slow.run(() => fetch('/api/slow'))

  // Local mock endpoint that immediately returns HTTP 500.
  const callBroken = () => broken.run(() => fetch('/api/broken'))

  return (
    <section className="section section--blue">
      <h2>Distributed Tracing</h2>
      <p className="section-desc">
        Every network call becomes a trace with real timing data.
      </p>

      <div className="btn-row">
        <div className="btn-stack">
          <button className="btn" onClick={callFast} disabled={fast.status === 'loading'}>
            Fast API Call
          </button>
          <StatusPill status={fast.status} labels={{ success: 'Success (~150ms)', error: 'Failed' }} />
        </div>

        <div className="btn-stack">
          <button className="btn" onClick={callSlow} disabled={slow.status === 'loading'}>
            Slow API Call (3s)
          </button>
          <StatusPill status={slow.status} labels={{ success: 'Success (3s)', error: 'Failed' }} />
        </div>

        <div className="btn-stack">
          <button className="btn" onClick={callBroken} disabled={broken.status === 'loading'}>
            Broken API Call (500)
          </button>
          <StatusPill status={broken.status} labels={{ success: 'Success', error: '500 Error' }} />
        </div>
      </div>
    </section>
  )
}
