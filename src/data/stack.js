// What the panel of the Skills section lights up. Any technology of skills.js
// can be chosen there as long as something lights up, and every light needs a
// source:
// - projects: their `technologies`, read at build time (practice ones are out)
// - `job`: what `experience_*.json` names about NotChatbot, or Rodrigo confirmed
// - `thesis`: what its repository uses; the text of the degree names the main ones
// The panel says where by itself. What else there is to say about one, his part
// in it, is a sentence of i18n/stack.js.

// The nine with a drawing: the ones named in the bio (`bento.description`)
export const core = [
  'Next.js',
  'React',
  'TypeScript',
  'RAG',
  'AI Agents',
  'MCP',
  'Convex',
  'Java',
  'Spring Boot'
]

export const job = [
  'Next.js',
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Convex',
  'WebSockets',
  'RAG',
  'AI Agents',
  'MCP',
  'Vercel AI SDK',
  'WhatsApp',
  'Instagram',
  'Meta API',
  'Tienda Nube',
  'Shopify',
  'WooCommerce',
  'VTEX',
  'Webhooks',
  'REST API',
  'Clerk',
  'MotherDuck',
  'Vercel',
  'npm',
  'Git'
]

export const thesis = [
  'Next.js',
  'React',
  'TypeScript',
  'Tailwind CSS',
  'TanStack Query',
  'Zustand',
  'RAG',
  'AI Agents',
  'MCP',
  'Vector Search',
  'Spring AI',
  'Java',
  'Spring Boot',
  'Spring Security',
  'JWT',
  'Flyway',
  'Swagger',
  'Docker',
  'Cloudflare R2',
  'PostgreSQL',
  'Redis'
]

// The trip of a message through NotChatbot, stop by stop: the panel that opens
// the piece under the nine. All of them are in `job`; the texts, one per stop,
// in i18n/stack.js
export const trip = [
  ['WhatsApp', 'Instagram'],
  ['Webhooks', 'Convex', 'RAG', 'Vercel AI SDK'],
  ['Tienda Nube', 'Shopify', 'WooCommerce', 'VTEX']
]

// Using the first is using the others, so nobody has to list them every time
const implies = {
  React: ['HTML', 'CSS', 'JavaScript'],
  Astro: ['HTML', 'CSS', 'JavaScript'],
  'Cloudflare R2': ['Cloudflare'],
  MySQL: ['SQL'],
  PostgreSQL: ['SQL'],
  SQLite: ['SQL']
}

/** The given technologies and the ones that come with them. */
export const withImplied = names =>
  new Set(names.flatMap(name => [name, ...(implies[name] ?? [])]))
