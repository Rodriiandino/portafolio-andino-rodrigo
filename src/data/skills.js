// One list per area; its name in each language is in i18n/stack.js.
// `icon` is only needed by the technologies drawn somewhere: the panel of the
// Skills section (stack.js), the bento and the project pages
export const skillsData = {
  aiAgents: [
    {
      name: 'RAG',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="M14 3v4a1 1 0 0 0 1 1h4m-7 13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v3m-5 5.5a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0m4.5 2L21 21" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      name: 'AI Agents',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="M6 6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2zm6-4v2m-3 8v9m6-9v9M5 16l4-2m6 0 4 2M9 18h6M10 8zM14 8z" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      name: 'MCP',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="m7 12 5 5-1.5 1.5a3.54 3.54 0 1 1-5-5zm10 0-5-5 1.5-1.5a3.54 3.54 0 1 1 5 5zM3 21l2.5-2.5m13-13L21 3m-11 8-2 2m5 1-2 2" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      name: 'Vercel AI SDK',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="M16 18a2 2 0 0 1 2 2 2 2 0 0 1 2-2 2 2 0 0 1-2-2 2 2 0 0 1-2 2m0-12a2 2 0 0 1 2 2 2 2 0 0 1 2-2 2 2 0 0 1-2-2 2 2 0 0 1-2 2M9 18a6 6 0 0 1 6-6 6 6 0 0 1-6-6 6 6 0 0 1-6 6 6 6 0 0 1 6 6" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      name: 'Vector Search',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="M3 19a2 2 0 1 0 4 0 2 2 0 1 0-4 0M17 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0m-7 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0m-3.5 5.5 4-4m3-3 4-4M3 5h4M5 3v4m12 12h4" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    { name: 'Spring AI' }
  ],
  // How he builds with AI: the agents that write code, and what they work with
  aiCoding: [
    { name: 'Claude Code' },
    { name: 'Codex' },
    {
      name: 'AGENTS.md',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="M14 3v4a1 1 0 0 0 1 1h4m-2 13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2M9 12h6m-6 4h4" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      name: 'Agent Skills',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="M12 6.5A7 7 0 0 0 3 6v13a7 7 0 0 1 9 .5A7 7 0 0 1 21 19V6a7 7 0 0 0-9 .5m0 0v13M6 10h3m-3 4h3m6-4h3m-3 4h3" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    { name: 'Subagents' },
    { name: 'Hooks' }
  ],
  providers: [
    { name: 'OpenAI' },
    { name: 'Anthropic' },
    { name: 'Gemini' },
    { name: 'Gemma' },
    { name: 'Vercel AI Gateway' }
  ],
  // Where the models of NotChatbot run, and how they are watched
  pods: [
    { name: 'Runpod' },
    { name: 'Vast.ai' },
    { name: 'Prometheus' },
    { name: 'Grafana' }
  ],
  security: [
    { name: 'Clerk' },
    {
      name: 'Spring Security',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="M6 11h12a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1m2 0V8a4 4 0 0 1 8 0v3m-4 3.5v2" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    { name: 'OAuth 2.0' },
    { name: 'JWT' },
    { name: 'Pentest' }
  ],
  frontEnd: [
    {
      name: 'HTML',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="m20 4-2 14.5-6 2-6-2L4 4z" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.5 8h-7l.5 4h6l-.5 3.5-2.5.75-2.5-.75-.1-.5" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      name: 'CSS',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="m20 4-2 14.5-6 2-6-2L4 4z" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.5 8h7L11 12h4l-.5 3.5-2.5.75-2.5-.75-.1-.5" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      name: 'JavaScript',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="m20 4-2 14.5-6 2-6-2L4 4z" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.5 8h3v8l-2-1m8-7H14a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h1.42a.5.5 0 0 1 .5.57l-.42 2.93-2 .5" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      name: 'TypeScript',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="M3 4.97C3 3.88 3.88 3 4.97 3h14.06C20.12 3 21 3.88 21 4.97v2.25a.84.84 0 0 1-1.69 0V4.97a.3.3 0 0 0-.28-.28H4.97a.3.3 0 0 0-.28.28v14.06q.02.26.28.28h15.19a.84.84 0 0 1 0 1.69H4.96A1.97 1.97 0 0 1 3 19.03zm5.34 5.34a.84.84 0 0 1 .85-.84h4.22a.84.84 0 0 1 0 1.69h-1.13v5.9a.84.84 0 1 1-1.69 0v-5.9H9.2a.84.84 0 0 1-.85-.85m7.35.1c.47-.57 1.2-.94 2.22-.94.94 0 1.64.32 2.12.83a.84.84 0 0 1-1.22 1.15c-.13-.13-.37-.3-.9-.3-.57 0-.81.2-.93.34a1 1 0 0 0-.2.51c0 .12.05.34.2.51.12.14.36.33.93.33q.12 0 .24.04a2.55 2.55 0 0 1 2.29 2.5c0 .44-.15 1.06-.6 1.6-.46.55-1.2.93-2.21.93-.94 0-1.65-.33-2.13-.83a.84.84 0 0 1 1.23-1.16c.12.13.37.3.9.3.56 0 .8-.19.92-.33a1 1 0 0 0 .2-.52 1 1 0 0 0-.2-.5c-.12-.15-.36-.34-.93-.34l-.24-.03a2.54 2.54 0 0 1-2.29-2.5c0-.45.15-1.07.6-1.6" fill="CurrentColor"/></svg>`
    },
    {
      name: 'React',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="M6.3 8.71C3.7 9.43 2 10.64 2 12c0 2.21 4.48 4 10 4q1.16 0 2.25-.1m3.44-.61C20.3 14.57 22 13.36 22 12c0-2.21-4.48-4-10-4q-1.16 0-2.25.1" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.3 15.29c-.67 2.61-.48 4.69.7 5.37 1.91 1.1 5.7-1.88 8.46-6.66q.6-1 1.04-2m1.2-3.28c.67-2.62.48-4.7-.7-5.38-1.91-1.1-5.7 1.88-8.46 6.66a25 25 0 0 0-1.04 2" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 5.42c-1.93-1.89-3.82-2.76-5-2.08C5.09 4.44 5.77 9.22 8.54 14q.58 1 1.2 1.9M12 18.57c1.93 1.9 3.82 2.77 5 2.09 1.91-1.1 1.23-5.88-1.54-10.66q-.56-.97-1.2-1.9m-2.76 4.77a1 1 0 1 0 1.01-1.73 1 1 0 0 0-1.01 1.73" stroke="CurrentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      name: 'Next.js',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="M9 15V9l7.74 10.65a9 9 0 1 1 2.26-2M15 12V9" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      name: 'Astro',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 20 20" fill="none"><path d="M6.97 16.8c-1-.89-1.28-2.76-.87-4.12.71.86 1.7 1.13 2.73 1.28 1.58.24 3.13.15 4.6-.56q.24-.14.5-.3.2.59.13 1.2a3.3 3.3 0 0 1-1.4 2.32q-.49.34-.98.66c-1 .67-1.28 1.45-.9 2.6l.03.12q-.74-.32-1.17-.99-.45-.69-.45-1.51.01-.4-.04-.8-.13-.94-.97-.94a1.13 1.13 0 0 0-1.18.9q0 .07-.04.14M2 13.1s2.7-1.31 5.4-1.31l2.05-6.3c.08-.31.3-.52.55-.52s.48.2.55.51l2.04 6.3c3.21 0 5.41 1.32 5.41 1.32L13.4.6c-.12-.36-.35-.6-.65-.6h-5.5c-.3 0-.51.24-.66.6z" fill="CurrentColor"/></svg>`
    },
    {
      name: 'Tailwind CSS',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="M6.5 10.5C7.3 7.5 9.2 6 12 6c4.2 0 4.7 3.2 6.8 3.7 1.4.35 2.6-.15 3.7-1.5-.8 3-2.7 4.5-5.5 4.5-4.2 0-4.7-3.2-6.8-3.7-1.4-.35-2.6.15-3.7 1.5M1.5 16.5c.8-3 2.7-4.5 5.5-4.5 4.2 0 4.7 3.2 6.8 3.7 1.4.35 2.6-.15 3.7-1.5-.8 3-2.7 4.5-5.5 4.5-4.2 0-4.7-3.2-6.8-3.7-1.4-.35-2.6.15-3.7 1.5" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    { name: 'TanStack Query' },
    { name: 'Zustand' },
    { name: 'Three.js' },
    { name: 'TanStack Router' }
  ],
  backEnd: [
    {
      name: 'Java',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 32 32" fill="none"><path d="M11.8 24.75s-1.22.7.87.95c2.54.29 3.83.25 6.63-.28 0 0 .73.46 1.76.86-6.27 2.68-14.18-.16-9.26-1.53m-.76-3.5s-1.38 1.01.72 1.22c2.71.28 4.84.31 8.55-.4 0 0 .5.51 1.32.8-7.58 2.21-16.02.17-10.6-1.62m6.45-5.95c1.54 1.78-.4 3.38-.4 3.38s3.9-2.03 2.11-4.56c-1.68-2.36-2.97-3.53 4-7.58 0 0-10.95 2.73-5.71 8.76m8.28 12.04s.9.74-1 1.32c-3.6 1.1-15.04 1.42-18.22.04-1.14-.5 1-1.18 1.67-1.32.7-.16 1.1-.13 1.1-.13-1.26-.9-8.2 1.76-3.52 2.52 12.78 2.07 23.29-.94 19.97-2.43M12.4 17.6S6.57 19 10.33 19.5c1.59.2 4.75.16 7.7-.09 2.4-.2 4.82-.63 4.82-.63s-.85.36-1.46.78c-5.91 1.55-17.32.83-14.03-.76 2.77-1.34 5.03-1.19 5.03-1.19m10.43 5.84c6-3.13 3.23-6.12 1.3-5.71-.48.09-.7.18-.7.18s.18-.28.52-.4c3.83-1.35 6.78 3.98-1.24 6.09 0-.01.1-.09.12-.16M19.2 0s3.33 3.32-3.15 8.44c-5.2 4.1-1.19 6.44 0 9.11-3.03-2.73-5.26-5.14-3.77-7.38 2.2-3.3 8.26-4.89 6.92-10.17m-6.22 31.9c5.76.37 14.6-.2 14.82-2.93 0 0-.4 1.03-4.76 1.85-4.92.93-10.99.82-14.59.23 0 0 .74.6 4.53.85" fill="CurrentColor" stroke-width=".4"/></svg>`
    },
    {
      name: 'Spring Boot',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 20 20" fill="none"><path d="M19.74 8.92 15.8 2.1a2.4 2.4 0 0 0-1.86-1.08H6.06A2.4 2.4 0 0 0 4.2 2.1L.25 8.92c-.34.6-.34 1.56 0 2.15L4.2 17.9a2.4 2.4 0 0 0 1.87 1.08h7.88a2.4 2.4 0 0 0 1.86-1.08l3.94-6.83c.34-.59.34-1.56 0-2.15M9.14 4.8a.81.81 0 0 1 1.63 0v4.85a.81.81 0 0 1-1.62 0zm.82 10.35a5.51 5.51 0 0 1-3.29-9.92.72.72 0 1 1 .87 1.16 4.06 4.06 0 0 0 4.84 6.52 4.06 4.06 0 0 0-.01-6.53.73.73 0 0 1 .85-1.17 5.53 5.53 0 0 1 .63 8.33 5.5 5.5 0 0 1-3.9 1.61" fill="CurrentColor"/></svg>`
    },
    {
      name: 'WebSockets',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="M7 10h14l-4-4m0 8H3l4 4" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    { name: 'Payload CMS' },
    { name: 'Rust' },
    { name: 'Tauri' },
    { name: 'Flyway' },
    { name: 'Swagger' },
    { name: 'Caffeine Cache' },
    { name: 'Sharp' },
    {
      name: 'Webhooks',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="M12 6v11m-5-4c0 5.5 10 5.5 10 0M12 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    { name: 'REST API' },
    { name: 'Ably' }
  ],
  databases: [
    {
      name: 'SQL',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 20 20" fill="none"><path d="M3.75 9.38a.94.94 0 0 0 .94-.94v-5h5.93v3.75a.94.94 0 0 0 .94.93h3.75v.32a.94.94 0 0 0 1.88 0V6.88c0-.25-.1-.5-.28-.67l-4.37-4.37a1 1 0 0 0-.67-.28h-7.5a1.56 1.56 0 0 0-1.56 1.57v5.3a.94.94 0 0 0 .94.95M14.3 6.25h-1.8v-1.8zm4.14 10a.94.94 0 0 1-.94.94h-2.19a.94.94 0 0 1-.94-.94v-4.37a.94.94 0 0 1 1.88 0v3.43h1.25a.94.94 0 0 1 .94.94m-11.27-.87a2 2 0 0 1-.86 1.4c-.47.31-1.04.4-1.54.4q-.65 0-1.27-.17a.94.94 0 1 1 .5-1.8c.54.14 1.18.12 1.29 0l.01-.06c-.15-.1-.53-.2-.77-.27-.42-.12-.86-.25-1.23-.49-.6-.38-.88-.97-.79-1.66a2 2 0 0 1 .84-1.38q.7-.48 1.88-.4.48.03.94.14a.94.94 0 0 1-.47 1.82 2.4 2.4 0 0 0-1.26-.03q.3.12.62.2c.43.13.91.27 1.31.54.6.4.9 1.03.8 1.76m5.94.15q.33-.7.33-1.47c0-1.72-1.26-3.12-2.82-3.12s-2.8 1.4-2.8 3.12 1.25 3.13 2.8 3.13q.64 0 1.2-.3l.02.02a.94.94 0 0 0 1.33-1.32zm-3.42-1.47c0-.67.43-1.25.93-1.25.51 0 .94.58.94 1.25v.06a.94.94 0 0 0-1.2 1.13c-.39-.16-.67-.64-.67-1.19" stroke-width="1.7" fill="CurrentColor"/></svg>`
    },
    {
      name: 'MySQL',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 20 20" fill="none"><path d="M10.83 17.5c-1.19-.86-2.99-3.21-3.33-5-.4.64-1.25 1.67-1.67 1.67-1.25-.74-.48-3.31 0-5-1.33-1.2-2.05-2.05-2.08-3.34-2.8-2.86-.37-4.39 2.08-2.5h.84c7.06.42 5.35 6.73 7.5 9.59 1.9.43 3.05 1.88 4.16 2.91-1.74-.16-2.32-.28-2.91 0 .4 1.37 1.77 1.84 2.91 2.5M7.5 5.83z" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      name: 'PostgreSQL',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="M16.37 2q-1.2 0-2.37.34l-.05.01a10 10 0 0 0-1.47-.13 5 5 0 0 0-2.58.61c-.7-.23-2.13-.63-3.64-.55a4.5 4.5 0 0 0-3.05 1.24c-.84.87-1.3 2.21-1.2 4.05a27.46 27.46 0 0 0 1.45 5.86c.43 1.14.9 2.16 1.64 2.86.37.35.88.64 1.48.62q.63-.05 1.13-.46c.16.2.33.3.49.38q.29.15.58.22.83.21 1.67.08.37-.07.76-.22l.03.81c.03.87.05 1.66.32 2.36.04.12.16.7.63 1.22s1.37.85 2.4.63a3.5 3.5 0 0 0 2.28-1.27c.6-.85.88-2.05.94-4.01l.05-.28.14.01h.02c.78.04 1.62-.07 2.33-.39.62-.28 1.1-.57 1.44-1.07q.15-.17.2-.54c.03-.26-.12-.66-.38-.85-.5-.38-.83-.23-1.17-.16q-.51.1-1.04.12c1-1.62 1.71-3.35 2.12-4.87q.36-1.36.38-2.46c.01-.72-.05-1.37-.5-1.92A6.2 6.2 0 0 0 16.37 2m-.04.53a5.7 5.7 0 0 1 4.6 2.02c.3.37.39.9.38 1.57a10 10 0 0 1-.37 2.33 18 18 0 0 1-2.49 5.4l.14.08c.25.1.81.18 1.95-.04.28-.06.5-.1.7.06a.4.4 0 0 1 .16.35q-.01.15-.1.28-.37.49-1.21.87a5 5 0 0 1-2.67.25h-.01c-.1.88-.31 2.62-.45 3.42a2.8 2.8 0 0 1-.7 1.53 3 3 0 0 1-1.63.77c-.89.18-1.54-.02-1.96-.36a2.6 2.6 0 0 1-.88-1.85q-.07-.6-.1-1.2-.03-1.05-.02-2.1-.57.51-1.33.64c-.6.1-1.12 0-1.44-.07a2 2 0 0 1-.44-.17 1 1 0 0 1-.38-.33.5.5 0 0 1-.05-.32.5.5 0 0 1 .19-.28q.25-.18.73-.27c.62-.13.83-.21.97-.31q.13-.13.46-.52v-.03q-.61-.03-1.15-.3c-.13.13-.78.8-1.59 1.74q-.5.6-1.1.63c-.4.02-.75-.17-1.05-.46a7 7 0 0 1-1.5-2.65 27 27 0 0 1-1.42-5.7c-.09-1.73.33-2.9 1.05-3.64A4 4 0 0 1 6.28 2.8c1.72-.1 3.36.49 3.69.61a4.3 4.3 0 0 1 2.48-.66q.73 0 1.45.18h.01q.31-.12.64-.19.88-.2 1.78-.2m.13.56h-.13q-.74 0-1.46.16a6.4 6.4 0 0 1 2.45 1.88 7 7 0 0 1 1.16 2.15l.04.2-.01.11v.01c.02.73-.17 1.23-.19 1.93-.02.5.12 1.1.15 1.74.03.61-.05 1.28-.45 1.93l.1.12a18 18 0 0 0 2.26-5.01q.33-1.28.35-2.2c.01-.6-.1-1.03-.25-1.21a5 5 0 0 0-4.02-1.8m-4.12.21c-1.01 0-1.74.3-2.3.75-.56.46-.94 1.1-1.2 1.74q-.36.97-.44 2h.02c.3-.16.7-.33 1.14-.43s.9-.12 1.31.03c.42.16.77.54.9 1.1.6 2.72-.19 3.72-.48 4.49q-.16.4-.29.84l.11-.02q.24-.02.47.09.45.2.6.65.04.1.06.23l.02.11a45 45 0 0 0 .01 3.12q.03.67.09 1.15a2.1 2.1 0 0 0 .68 1.48c.3.24.7.4 1.47.24.66-.14 1.07-.33 1.34-.6.27-.28.43-.66.54-1.24.15-.88.47-3.42.5-3.9q-.02-.53.16-.84c.12-.22.31-.35.47-.42l.22-.08q-.1-.14-.2-.27a4 4 0 0 1-.58-.92l-.22-.4q-.18-.3-.4-.73a9 9 0 0 1-.8-1.9c-.18-.67-.2-1.36.23-1.84q.57-.65 2.09-.51l-.1-.28a6 6 0 0 0-.9-1.47 5.6 5.6 0 0 0-4.42-2.16zm-5.7.05H6.3c-.87.05-1.69.3-2.27.9s-.98 1.6-.9 3.23a26.75 26.75 0 0 0 1.38 5.53c.4 1.07.9 2 1.37 2.45q.35.32.62.3c.2 0 .41-.11.69-.43q.75-.88 1.55-1.7a2.9 2.9 0 0 1-1-2.63c.09-.62.1-1.2.1-1.65l-.05-.92V8.4a8 8 0 0 1 .5-2.81c.25-.62.6-1.25 1.14-1.76a10 10 0 0 0-2.8-.48m10.65 4.4c-.58 0-.91.15-1.08.34-.25.27-.27.75-.12 1.33s.46 1.25.75 1.79l.4.72.26.46.15.3c.23-.46.27-.92.24-1.39-.03-.59-.17-1.18-.15-1.8.03-.7.17-1.16.18-1.71zm-7.07.1q-.27 0-.53.06a4 4 0 0 0-1.3.56l-.01.02q.01.19.04.85c0 .47 0 1.08-.1 1.73-.2 1.43.86 2.61 2.11 2.61q.13-.44.32-.9c.35-.91 1.03-1.58.46-4.17-.1-.43-.29-.6-.54-.7q-.22-.07-.45-.07m6.8.16h.04l.15.02q.07.02.12.05a.1.1 0 0 1 .07.09q0 .07-.03.12l-.1.12a.6.6 0 0 1-.33.18.54.54 0 0 1-.46-.18l-.06-.1a.1.1 0 0 1 .04-.12l.1-.07q.22-.1.46-.1m-6.72.14q.07 0 .14.02.2.02.34.1l.11.09.04.06.01.08q0 .07-.06.13l-.13.1a.6.6 0 0 1-.38.1.6.6 0 0 1-.46-.33.2.2 0 0 1-.04-.15c.01-.09.09-.13.16-.16a1 1 0 0 1 .27-.03m7.78 6.12-.32.1a.4.4 0 0 0-.2.18q-.1.14-.1.56l.14.06a4.6 4.6 0 0 0 2.25-.22q.44-.2.8-.52c-1.2.24-1.87.18-2.28.01q-.15-.06-.29-.17m-6.9.08h-.02c-.04 0-.1.02-.23.16-.3.32-.4.53-.66.72-.24.19-.56.29-1.2.42q-.29.06-.4.12l.06.04q.16.08.31.12c.28.07.73.14 1.2.07s.96-.3 1.38-.87q.1-.15.02-.4a.6.6 0 0 0-.28-.33z" fill="CurrentColor"/></svg>`
    },
    {
      name: 'Convex',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="M4 6c0 1.66 3.58 3 8 3s8-1.34 8-3-3.58-3-8-3-8 1.34-8 3m0 0v6c0 1.66 3.58 3 8 3q.9 0 1.74-.07M20 6v5M4 12v6c0 1.66 3.58 3 8 3m7-6-2 3h4l-2 3" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      name: 'MotherDuck',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="M4 6c0 1.66 3.58 3 8 3s8-1.34 8-3-3.58-3-8-3-8 1.34-8 3m0 0v12c0 1.66 3.58 3 8 3m8-15v5m-5 10v-3m3 3v-6m3 6v-4" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    { name: 'ClickHouse' },
    { name: 'SQLite' },
    { name: 'Redis' },
    { name: 'Typesense' }
  ],
  infrastructure: [
    {
      name: 'Docker',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="M22.8 9.96c-.07-.04-.62-.47-1.81-.47q-.46 0-.93.09a3.5 3.5 0 0 0-1.57-2.36l-.32-.18-.2.3q-.4.6-.56 1.3c-.22.88-.09 1.72.36 2.43-.53.31-1.41.39-1.6.39H1.68c-.37 0-.68.3-.68.7 0 1.26.2 2.52.64 3.7a5.6 5.6 0 0 0 2.2 2.88c1.08.66 2.85 1.03 4.86 1.03q1.31 0 2.66-.24 1.86-.33 3.51-1.27 1.36-.79 2.39-1.97a13 13 0 0 0 2.33-4.02h.2c1.26 0 2.04-.5 2.47-.93q.43-.4.65-.96l.09-.26zm-19.76 1.1h1.93c.09 0 .18-.09.18-.19V9.15a.2.2 0 0 0-.18-.18H3.04q-.17.02-.18.18v1.73q.02.16.18.18m2.67 0h1.93q.17-.02.18-.19V9.15a.2.2 0 0 0-.18-.18H5.71q-.16.02-.18.18v1.73q.02.16.18.18m2.72 0h1.92q.18-.02.19-.19V9.15q0-.16-.19-.18H8.43q-.16.02-.17.18v1.73q.01.16.17.18m2.68 0h1.95q.14-.02.16-.19V9.15q-.01-.16-.16-.18H11.1q-.15.02-.17.18v1.73q.02.16.17.18M5.7 8.58h1.93c.1 0 .18-.1.18-.2V6.66q-.02-.16-.18-.17H5.71q-.16 0-.18.17V8.4c.01.1.08.2.18.2m2.72 0h1.92c.11 0 .19-.1.19-.2V6.66q0-.16-.19-.17H8.43q-.16 0-.17.17V8.4c0 .1.07.2.17.2m2.68 0h1.95c.08 0 .16-.1.16-.2V6.66q-.02-.16-.16-.17H11.1q-.15 0-.17.17V8.4c0 .1.08.2.17.2m0-2.51h1.95q.14-.02.16-.18V4.2Q13.2 4 13.06 4H11.1q-.15 0-.17.19V5.9q.02.17.17.18m2.7 4.97h1.94q.17-.02.18-.18V9.15a.2.2 0 0 0-.18-.18h-1.94c-.08 0-.16.08-.16.18v1.73q.02.16.16.18" fill="CurrentColor"/></svg>`
    },
    { name: 'Vercel' },
    { name: 'Cloudflare' },
    { name: 'Cloudflare R2' }
  ],
  // What the CRM of NotChatbot connects
  channels: [
    {
      name: 'WhatsApp',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="m3 21 1.65-3.8a9 9 0 1 1 3.4 2.9zM9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      name: 'Instagram',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8m5-1.2v.01" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      name: 'Messenger',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="M12 3c5 0 9 3.6 9 8.2s-4 8.2-9 8.2q-1.4 0-2.7-.4L6 21v-3.4c-1.9-1.5-3-3.8-3-6.4C3 6.6 7 3 12 3zM7.5 13l3-3 3 2.5 3-3" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      name: 'TikTok',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="M21 7.92v4.03A9.95 9.95 0 0 1 16 10v4.5a6.5 6.5 0 1 1-8-6.33v4.33a2.5 2.5 0 1 0 4 2V3h4.08A6 6 0 0 0 21 7.92z" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    { name: 'Meta API' }
  ],
  stores: [
    {
      name: 'Tienda Nube',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="M7 18a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 9.2a4.4 4.4 0 0 1-.5 8.8z" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      name: 'Shopify',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="M5.5 8h13l1 12.5h-15zM9 8V6.5a3 3 0 0 1 6 0V8m-1 4c-1-1-4-.9-4 .8s4 1.3 4 3-3 1.8-4.2.7" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      name: 'WooCommerce',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="M4 5h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-5l1 3-5-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2m2.5 3.5 2 5 3.5-5 .8 5 4.2-5" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      name: 'VTEX',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="M4 4.5h16.5L13 19.5h-2L7.5 13m-5-8.5L7.5 13m0 0 1.5 2.5 4-7H7" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      name: 'Mercado Libre',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="M2.5 12c0-4 4.2-7 9.5-7s9.5 3 9.5 7-4.2 7-9.5 7-9.5-3-9.5-7zm.8-2.5c2.7 1 4.2.3 5.7-.5 1-.5 2-.5 3-.1m8.7.6c-2.7 1-4.7-.6-6.7-.7-1.5 0-3 2-4 3.2 1.2 1 2.5.3 3.5-.7l4.5 4" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      name: 'Magento',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 24 24" fill="none"><path d="m12 2.5 8.5 5v9.5l-3 1.7V9.2L12 6 6.5 9.2v9.5l-3-1.7V7.5zM10 10v10l2 1.2 2-1.2V10" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    }
  ],
  else: [
    {
      name: 'Git',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 20 20" fill="none"><path d="M10 7.5a.83.83 0 1 1 0-1.67.83.83 0 0 1 0 1.67m0 0v5m0 0a.83.83 0 1 1 0 1.67.83.83 0 0 1 0-1.67m2.5-3.33L10.83 7.5M9.17 5.83 7.58 4.25M12.5 10a.83.83 0 1 0 1.67 0 .83.83 0 0 0-1.67 0" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="m11.2 2.17 6.63 6.62a1.7 1.7 0 0 1 0 2.41l-6.63 6.63a1.7 1.7 0 0 1-2.4 0L2.16 11.2a1.7 1.7 0 0 1 0-2.4l6.62-6.63a1.7 1.7 0 0 1 2.41 0" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      name: 'GitHub',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 20 20" fill="none"><path d="M7.5 15.83c-3.58 1.17-3.58-2.08-5-2.5m10 4.17v-2.92c0-.83.08-1.16-.42-1.66 2.34-.25 4.59-1.17 4.59-5 0-1-.4-1.96-1.09-2.67a3.5 3.5 0 0 0-.08-2.67s-.92-.25-2.92 1.09c-1.7-.44-3.47-.44-5.16 0-2-1.34-2.92-1.09-2.92-1.09a3.5 3.5 0 0 0-.08 2.67 3.8 3.8 0 0 0-1.09 2.67c0 3.83 2.25 4.75 4.59 5-.5.5-.5 1-.42 1.66v2.92" stroke="CurrentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      name: 'VSCode',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 20 20" fill="none"><path d="M19.3 2.16 15.17.18a1.2 1.2 0 0 0-1.43.24L5.87 7.6 2.44 5a.8.8 0 0 0-1.07.04l-1.1 1a.83.83 0 0 0 0 1.23L3.25 10 .27 12.72a.83.83 0 0 0 0 1.23l1.1 1a.8.8 0 0 0 1.07.05l3.43-2.61 7.89 7.2a1.2 1.2 0 0 0 1.42.23l4.12-1.98a1.3 1.3 0 0 0 .7-1.13V3.28c0-.48-.28-.92-.7-1.13M15 14.54 9.02 10 15 5.46z" fill="CurrentColor"/></svg>`
    },
    {
      name: 'IntelliJ IDEA',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 20 20" fill="none"><path d="M0 0v20h20V0zm3.1 2.6h4.17v1.52H6.1v5.23h1.16v1.53H3.1V9.35h1.2V4.12H3.1zm9.21 0h1.86V8q.01.77-.19 1.3a2.5 2.5 0 0 1-1.53 1.49q-.58.23-1.2.23a3.4 3.4 0 0 1-2.69-1.25l1.16-1.3q.3.37.7.6.35.22.78.24.49 0 .84-.33c.18-.23.28-.55.28-1.06zM1.85 16.24h7.5v1.25h-7.5z" fill="CurrentColor"/></svg>`
    },
    {
      name: 'Android Studio',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 20 20" fill="none"><path d="M.83 15a9 9 0 0 1 1.37-4.1 8.7 8.7 0 0 1 3.13-2.98L3.8 5.25a.5.5 0 0 1-.06-.4.5.5 0 0 1 .27-.3.4.4 0 0 1 .38-.05.6.6 0 0 1 .33.25l1.54 2.67a9.6 9.6 0 0 1 7.5 0l1.54-2.67a.6.6 0 0 1 .34-.25.4.4 0 0 1 .37.04.5.5 0 0 1 .27.31q.06.21-.06.4l-1.54 2.67a8.7 8.7 0 0 1 3.13 2.98 9 9 0 0 1 1.37 4.1zm5-2.3a1 1 0 0 0 .74-.3 1 1 0 0 0 .3-.73 1 1 0 0 0-.3-.74 1 1 0 0 0-.74-.3 1 1 0 0 0-.74.3 1 1 0 0 0-.3.74q0 .44.3.74t.74.3m8.34 0a1 1 0 0 0 .74-.3 1 1 0 0 0 .3-.73 1 1 0 0 0-.3-.74 1 1 0 0 0-.74-.3 1 1 0 0 0-.74.3 1 1 0 0 0-.3.74q0 .44.3.74t.74.3" fill="CurrentColor"/></svg>`
    },
    {
      name: 'Figma',
      icon: `<svg aria-hidden="true" class="responsive-svg" viewBox="0 0 20 20" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M7.22 7.85a2.15 2.15 0 1 0 0 4.3h2.16v-4.3zM9.38 6.6H7.22a2.15 2.15 0 0 1 0-4.3h2.16zm1.24-4.3v4.3h2.16a2.15 2.15 0 0 0 0-4.3zm2.16 5.55a2.15 2.15 0 0 0-2.15 2.11v.07a2.15 2.15 0 1 0 2.15-2.18M7.22 13.4a2.15 2.15 0 1 0 2.16 2.16V13.4z" fill="CurrentColor"/></svg>`
    },
    { name: 'npm' },
    { name: 'Bun' },
    { name: 'Playwright' },
    { name: 'Vitest' }
  ]
}
