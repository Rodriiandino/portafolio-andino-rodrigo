// Serves the build, runs the given commands against it at the same time and
// shuts the server down: nothing to start by hand and nothing left running.
//
// Usage: npm run build, then
//   npm run check:browser                                   check:ui + check:reveal
//   npm run with:preview -- "npm run capture -- --lang=es"  any other command
// The commands find the address in CHECK_BASE. Exit code 1 if any of them fails.
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { preview } from 'astro'

const commands = process.argv.slice(2)
if (!commands.length) {
  console.error('with-preview: usage: npm run with:preview -- "<command>" …')
  process.exit(1)
}
if (!existsSync('dist/index.html')) {
  console.error('with-preview: no dist/. Run npm run build first.')
  process.exit(1)
}

const server = await preview({
  root: process.cwd(),
  logLevel: 'error',
  // Away from 4321, where a dev server may be running
  server: { port: 4390, host: '127.0.0.1' }
})
const base = `http://127.0.0.1:${server.port}`

// Output is held until the end so two commands do not mix their lines
const run = command =>
  new Promise(resolve => {
    const child = spawn(command, {
      shell: true,
      env: { ...process.env, CHECK_BASE: base }
    })
    let output = ''
    child.stdout.on('data', data => (output += data))
    child.stderr.on('data', data => (output += data))
    child.once('close', code => {
      console.log(`\n=== ${command} (exit ${code})\n${output.trimEnd()}`)
      resolve(code === 0)
    })
  })

const results = await Promise.all(commands.map(run))
await server.stop()
process.exit(results.every(Boolean) ? 0 : 1)
