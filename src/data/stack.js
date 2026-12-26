// What the panel of the Skills section lights up. The nine technologies are the
// ones named in the bio (`bento.description`), and every light needs a source:
// - projects: their `technologies`, read at build time (practice ones are out)
// - `job` and `thesis`: `experience_*.json`, where the text names each one
// The panel says where by itself; `note` adds a sentence of ui.js
// (`skills.note.*`) for what the lights cannot tell.
export const core = [
  { name: 'Next.js', job: true, thesis: true },
  { name: 'React', job: true, thesis: true },
  { name: 'TypeScript', job: true, thesis: true },
  { name: 'RAG', job: true, thesis: true, note: 'rag' },
  { name: 'AI Agents', job: true, note: 'agents' },
  { name: 'MCP', job: true, thesis: true, note: 'mcp' },
  { name: 'Convex', job: true, note: 'convex' },
  { name: 'Java', thesis: true },
  { name: 'Spring Boot', thesis: true }
]
