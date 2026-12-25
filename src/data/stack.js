// What the panel of the Skills section lights up. The nine technologies are the
// ones named in the bio (`bento.description`), and every light needs a source:
// - projects: their `technologies`, read at build time (practice ones are out)
// - `job` and `thesis`: `experience_*.json`, where the text names each one
// `note` is the key of its sentence in ui.js (`skills.note.*`).
export const core = [
  { name: 'Next.js', job: true, note: 'jobAndProjects' },
  { name: 'React', job: true, note: 'jobAndProjects' },
  { name: 'TypeScript', job: true, note: 'jobAndProjects' },
  { name: 'RAG', thesis: true, note: 'rag' },
  { name: 'AI Agents', job: true, note: 'agents' },
  { name: 'MCP', job: true, note: 'mcp' },
  { name: 'Convex', job: true, note: 'convex' },
  { name: 'Java', note: 'projects' },
  { name: 'Spring Boot', note: 'projects' }
]
