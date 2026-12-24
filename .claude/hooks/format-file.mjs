// PostToolUse (Edit|Write|MultiEdit): runs Prettier on the file just edited, on
// the same files as `npm run format`. It never blocks: without node_modules or
// with a syntax error half way through a change, the file stays as it was.
import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'

const { tool_input: input } = JSON.parse(readFileSync(0, 'utf8'))
if (!input?.file_path) process.exit(0)

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd()
const file = resolve(root, input.file_path)
const path = relative(root, file)
const prettier = join(root, 'node_modules/prettier/bin/prettier.cjs')

if (
  /^(src\/.+\.(astro|js|jsx|ts|css)|scripts\/.+\.mjs)$/.test(path) &&
  existsSync(file) &&
  existsSync(prettier)
)
  spawnSync(process.execPath, [prettier, '--write', file], {
    cwd: root,
    stdio: 'ignore',
    timeout: 20_000
  })
