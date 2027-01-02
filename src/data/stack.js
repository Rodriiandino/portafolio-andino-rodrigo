// What the panel of the Skills section lights up. Any technology of skills.js
// can be chosen there as long as something lights up, and every light needs a
// source:
// - projects: their `technologies`, read at build time (practice ones are out)
// - `job`: what `experience_*.json` names about NotChatbot, or Rodrigo confirmed
// - `portfolio`: what this repository uses, in public view
// - `thesis`: what its repository uses; the text of the degree names the main ones
// The panel says where by itself. What else there is to say about one is a
// sentence of i18n/stack.js. Not everything he touched is here: the basic ones
// are left out.

// The nine with a drawing, the ones named in the bio (`bento.description`), on
// three shelves: their names are in i18n/stack.js
export const shelves = {
  frontEnd: ['Next.js', 'React', 'TypeScript'],
  ai: ['RAG', 'AI Agents', 'MCP'],
  backEnd: ['Convex', 'Java', 'Spring Boot']
}
export const core = Object.values(shelves).flat()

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
  'OpenAI',
  'Anthropic',
  'Gemini',
  'Gemma',
  'Vercel AI Gateway',
  'Claude Code',
  'WhatsApp',
  'Instagram',
  'Messenger',
  'TikTok',
  'Meta API',
  'Tienda Nube',
  'Shopify',
  'WooCommerce',
  'VTEX',
  'Mercado Libre',
  'Magento',
  'Webhooks',
  'REST API',
  'Clerk',
  'OAuth 2.0',
  'Pentest',
  'Ably',
  'MotherDuck',
  'ClickHouse',
  'Typesense',
  'Vercel',
  'Runpod',
  'Vast.ai',
  'Prometheus',
  'Grafana',
  'npm',
  'Bun',
  'Playwright',
  'Vitest',
  'Git',
  'GitHub'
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

// This site. How it is made is in its repository: .claude, AGENTS.md, .mcp.json
export const portfolio = [
  'Claude Code',
  'AGENTS.md',
  'Agent Skills',
  'Subagents',
  'Hooks',
  'MCP',
  'Astro',
  'Vercel',
  'Git',
  'GitHub'
]

// The programs he works in: no project says it used them, so instead of lights
// they show what he works with there. Without this they could not be chosen
export const tools = {
  VSCode: ['TypeScript', 'React', 'Next.js', 'Astro'],
  'IntelliJ IDEA': ['Java', 'Spring Boot', 'Spring Security'],
  'Android Studio': ['Java'],
  Figma: ['CSS', 'Tailwind CSS'],
  Codex: ['AGENTS.md', 'Agent Skills', 'MCP']
}

// What stands out from his work, in view under the panel: its texts are in
// i18n/stack.js. `like` are products that do the same; `uses`, what it runs on
export const feats = {
  coding: {
    uses: [
      'Claude Code',
      'Codex',
      'AGENTS.md',
      'Agent Skills',
      'Subagents',
      'Hooks'
    ],
    href: 'https://github.com/Rodriiandino/portafolio-andino-rodrigo/tree/main/.claude'
  },
  review: {
    like: {
      Greptile: 'https://www.greptile.com/',
      CodeRabbit: 'https://www.coderabbit.ai/',
      'Cursor Bugbot': 'https://cursor.com/bugbot',
      Qodo: 'https://www.qodo.ai/'
    }
  },
  pods: { uses: ['Runpod', 'Vast.ai', 'Prometheus', 'Grafana'] }
}

// The trip of a message through NotChatbot, stop by stop: the panel that opens
// the piece under the nine. All of them are in `job`; the texts, one per stop,
// in i18n/stack.js
export const trip = [
  ['WhatsApp', 'Instagram', 'Messenger', 'TikTok'],
  ['Webhooks', 'Convex', 'RAG', 'Vercel AI SDK'],
  ['Tienda Nube', 'Shopify', 'WooCommerce', 'VTEX', 'Mercado Libre', 'Magento']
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

/** What a project uses. Its public code is on GitHub. */
export const projectUses = ({ technologies, github }) =>
  withImplied([...technologies, ...(github ? ['Git', 'GitHub'] : [])])

/** The given technologies and the ones that come with them. */
export const withImplied = names =>
  new Set(names.flatMap(name => [name, ...(implies[name] ?? [])]))
