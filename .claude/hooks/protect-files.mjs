// PreToolUse (Edit|Write|MultiEdit): stops hand edits to generated files, where
// the change would be lost or break the install. Exit code 2 blocks the edit
// and shows the reason.
import { readFileSync } from 'node:fs'
import { relative, resolve } from 'node:path'

const { tool_input: input } = JSON.parse(readFileSync(0, 'utf8'))
if (!input?.file_path) process.exit(0)

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd()
const path = relative(root, resolve(root, input.file_path))

const rules = [
  [
    /^package-lock\.json$/,
    'El lockfile lo escribe npm: usá npm install o npm uninstall.'
  ],
  [
    /^(dist|\.astro|\.vercel|node_modules)\//,
    'Es un archivo generado: cambiá la fuente y volvé a compilar.'
  ]
]
const broken = rules.find(([pattern]) => pattern.test(path))
if (broken) {
  console.error(`${path}: ${broken[1]}`)
  process.exit(2)
}
