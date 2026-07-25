import './App.css'
import { ErrorsSection } from './components/ErrorsSection'
import { TracesSection } from './components/TracesSection'
import { VitalsSection } from './components/VitalsSection'

function App() {
  return (
    <>
      <header className="app-header">
        <h1>Frontend Observability Demo</h1>
        <p>Errors, traces, and Web Vitals — captured live with Grafana Faro</p>
      </header>

      <ErrorsSection />
      <TracesSection />
      <VitalsSection />
    </>
  )
}

export default App
