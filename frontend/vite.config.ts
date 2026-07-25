import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'

// Dev-only mock backend for the Traces demo section: a slow endpoint (3s delay)
// and a broken endpoint (immediate 500), so the "Distributed Tracing" buttons
// have something local to hit besides the real jsonplaceholder API.
function mockApiPlugin(): Plugin {
  return {
    name: 'mock-api-endpoints',
    configureServer(server) {
      server.middlewares.use('/api/slow', (_req, res) => {
        setTimeout(() => {
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: true, delayedMs: 3000 }))
        }, 3000)
      })

      server.middlewares.use('/api/broken', (_req, res) => {
        res.statusCode = 500
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ error: 'Simulated server error' }))
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), mockApiPlugin()],
})
