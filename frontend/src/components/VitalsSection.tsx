import { useEffect, useState } from 'react'
import { onLCP, onCLS, onINP, onTTFB } from 'web-vitals'
import type { Metric } from 'web-vitals'

type VitalKey = 'LCP' | 'CLS' | 'INP' | 'TTFB'

const VITAL_META: Record<VitalKey, { label: string; format: (v: number) => string }> = {
  LCP: { label: 'LCP', format: (v) => `${Math.round(v)}ms` },
  CLS: { label: 'CLS', format: (v) => v.toFixed(3) },
  INP: { label: 'INP', format: (v) => `${Math.round(v)}ms` },
  TTFB: { label: 'TTFB', format: (v) => `${Math.round(v)}ms` },
}

function VitalCard({ vitalKey, metric }: { vitalKey: VitalKey; metric: Metric | null }) {
  const meta = VITAL_META[vitalKey]
  const rating = metric?.rating ?? 'pending'

  return (
    <div className="vital-card">
      <div className="vital-label">{meta.label}</div>
      <div className="vital-value">{metric ? meta.format(metric.value) : '—'}</div>
      <span className={`vital-rating vital-rating--${rating}`}>
        {metric ? rating.replace('-', ' ') : 'measuring...'}
      </span>
    </div>
  )
}

export function VitalsSection() {
  const [metrics, setMetrics] = useState<Partial<Record<VitalKey, Metric>>>({})

  // These callbacks are purely for the on-screen readout below — Faro has its
  // own WebVitalsInstrumentation already sending the same metrics to Grafana.
  useEffect(() => {
    // reportAllChanges keeps the on-screen values live during the demo instead of
    // only finalizing when the tab is hidden (e.g. when switching over to Grafana).
    onLCP((m) => setMetrics((prev) => ({ ...prev, LCP: m })), { reportAllChanges: true })
    onCLS((m) => setMetrics((prev) => ({ ...prev, CLS: m })), { reportAllChanges: true })
    onINP((m) => setMetrics((prev) => ({ ...prev, INP: m })), { reportAllChanges: true })
    onTTFB((m) => setMetrics((prev) => ({ ...prev, TTFB: m })))
  }, [])

  return (
    <section className="section section--green">
      <h2>Performance — Captured Automatically</h2>
      <p className="section-desc">
        No button needed — Faro measures these passively as the page loads.
      </p>

      <div className="vitals-grid">
        <VitalCard vitalKey="LCP" metric={metrics.LCP ?? null} />
        <VitalCard vitalKey="CLS" metric={metrics.CLS ?? null} />
        <VitalCard vitalKey="INP" metric={metrics.INP ?? null} />
        <VitalCard vitalKey="TTFB" metric={metrics.TTFB ?? null} />
      </div>

      <p className="section-note">
        These same metrics are being sent to Grafana in real time via Faro — nothing additional was written for that.
      </p>
    </section>
  )
}
