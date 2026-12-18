import { spawn } from 'node:child_process'
import { join } from 'node:path'

const rootDir = process.cwd()
const viteBin = join(rootDir, 'node_modules', 'vite', 'bin', 'vite.js')

console.log('\x1b[36m%s\x1b[0m', '⚡ Starting DealVolt Full-Stack (Vite Frontend + Express API)...')

const server = spawn(process.execPath, ['--watch', 'server/server.js'], {
  stdio: 'inherit',
  shell: false,
})

const client = spawn(process.execPath, [viteBin], {
  stdio: 'inherit',
  shell: false,
})

const shutdown = () => {
  try {
    server.kill()
    client.kill()
  } catch (_) {}
  process.exit(0)
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
