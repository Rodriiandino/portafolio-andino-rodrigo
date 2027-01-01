// Texts of the Skills section that go with data: the name of each area of
// skills.js, a sentence for what the lights of a technology cannot tell, the
// things that stand out and the trip of a message through NotChatbot (its
// stops are in data/stack.js). The sentences say what a technology is there for,
// not the detail of his work on it: any list of it would fall short.
// Same shape in both languages: check:content compares them.
export const stack = {
  es: {
    areas: {
      channels: 'Redes sociales',
      stores: 'Tiendas online',
      aiAgents: 'IA & Agentes',
      aiCoding: 'Desarrollo con IA',
      providers: 'Proveedores de IA',
      pods: 'Pods con GPU',
      security: 'Seguridad',
      frontEnd: 'Front-end',
      backEnd: 'Back-end',
      databases: 'Bases de datos',
      infrastructure: 'Infraestructura',
      else: 'Herramientas'
    },
    // The nine main ones
    shelves: { frontEnd: 'Front-end', ai: 'IA', backEnd: 'Back-end y datos' },
    // For the ones of an area without a sentence of their own
    areaNotes: {
      channels: 'Un canal del CRM que lidero.',
      stores: 'Se conecta con el CRM que lidero.',
      pods: 'Parte del hosting propio de modelos de IA.'
    },
    notes: {
      RAG: 'Es el tema de la tesis, aprobada con 10.',
      'AI Agents':
        'En la tesis buscan, organizan y crean material desde el chat. En el trabajo, el equipo que lidero los sumó a sus procesos.',
      MCP: 'El equipo que lidero lo sumó a sus procesos.',
      Convex: 'Los datos en tiempo real de NotChatbot.',
      'Meta API': 'Conecta el CRM con WhatsApp, Instagram y Messenger.',
      Webhooks: 'Conectan el CRM con las redes y las tiendas.',
      npm: 'Creé y publiqué paquetes propios para el equipo.',
      MotherDuck: 'Analítica sobre bases OLAP.',
      ClickHouse: 'Una base OLAP, para analítica.',
      Anthropic: 'Los modelos Claude.',
      'Claude Code': 'El agente con el que programo.',
      Codex: 'El agente de programación de OpenAI.',
      'AGENTS.md': 'Las reglas de un proyecto, escritas para cualquier agente.',
      'Agent Skills':
        'Guías que el agente abre cuando el tema lo pide: diseño, SEO, imágenes.',
      Subagents:
        'Cada uno revisa lo suyo: SEO, accesibilidad, rendimiento, contenido.',
      Hooks: 'Controles que corren solos con cada edición del agente.',
      'OAuth 2.0': 'Para conectar cuentas de otros servicios con permiso.',
      Pentest: 'Preparación para pentest y mejoras de seguridad.',
      VSCode: 'Mi editor para la web.',
      'IntelliJ IDEA': 'Mi entorno para el back-end en Java.',
      'Android Studio': 'El entorno para desarrollar en Android.',
      Figma: 'Para diseñar una interfaz antes de programarla.'
    },
    // What stands out, in view under the panel (`feats` in data/stack.js)
    feats: {
      coding: {
        title: 'Desarrollo con agentes de IA',
        text: 'Les doy reglas, guías y controles para que cada cambio llegue revisado y probado. Este portafolio está hecho así, y se puede ver cómo.',
        label: 'Con',
        link: 'Ver la configuración en GitHub'
      },
      review: {
        title: 'Creé un revisor de código con IA',
        text: 'Automaticé y optimicé todo el proceso de revisión de pull requests en NotChatbot.',
        label: 'Del mismo tipo que'
      },
      pods: {
        title: 'Modelos de IA en pods con GPU',
        text: 'Trabajo en el hosting propio de los modelos de NotChatbot: escalado, métricas y tableros.',
        label: 'Con'
      }
    },
    trip: {
      open: 'El CRM que lidero, por dentro',
      note: 'Lidero este CRM con IA. Así viaja un mensaje.',
      stops: [
        'Alguien escribe',
        'Entra al CRM y la IA prepara la respuesta',
        'Se conecta con la tienda'
      ]
    }
  },
  en: {
    areas: {
      channels: 'Social networks',
      stores: 'Online stores',
      aiAgents: 'AI & Agents',
      aiCoding: 'Building with AI',
      providers: 'AI providers',
      pods: 'GPU pods',
      security: 'Security',
      frontEnd: 'Front-end',
      backEnd: 'Back-end',
      databases: 'Databases',
      infrastructure: 'Infrastructure',
      else: 'Tools'
    },
    shelves: { frontEnd: 'Front-end', ai: 'AI', backEnd: 'Back end and data' },
    areaNotes: {
      channels: 'A channel of the CRM I lead.',
      stores: 'It connects to the CRM I lead.',
      pods: 'Part of the self-hosting of AI models.'
    },
    notes: {
      RAG: 'It is the subject of the thesis, graded 10 out of 10.',
      'AI Agents':
        'In the thesis they search, organize and create material from the chat. At work, the team I lead added them to its workflows.',
      MCP: 'The team I lead added it to its workflows.',
      Convex: "NotChatbot's real-time data.",
      'Meta API': 'It connects the CRM to WhatsApp, Instagram and Messenger.',
      Webhooks: 'They connect the CRM with social networks and stores.',
      npm: 'I built and published packages for the team.',
      MotherDuck: 'Analytics on OLAP databases.',
      ClickHouse: 'An OLAP database, for analytics.',
      Anthropic: 'The Claude models.',
      'Claude Code': 'The agent I code with.',
      Codex: "OpenAI's coding agent.",
      'AGENTS.md': 'The rules of a project, written for any agent.',
      'Agent Skills':
        'Guides the agent opens when the task calls for them: design, SEO, images.',
      Subagents:
        'Each one reviews its own: SEO, accessibility, performance, content.',
      Hooks: 'Checks that run by themselves on every edit of the agent.',
      'OAuth 2.0': 'To connect accounts of other services with permission.',
      Pentest: 'Pentest readiness and security improvements.',
      VSCode: 'My editor for the web.',
      'IntelliJ IDEA': 'My environment for the Java back end.',
      'Android Studio': 'The environment for Android development.',
      Figma: 'To design an interface before coding it.'
    },
    feats: {
      coding: {
        title: 'Building with AI agents',
        text: 'I give them rules, guides and checks so every change arrives reviewed and tested. This portfolio is made that way, and you can see how.',
        label: 'With',
        link: 'See the setup on GitHub'
      },
      review: {
        title: 'I built an AI code reviewer',
        text: 'I automated and optimized the whole pull request review process at NotChatbot.',
        label: 'The same kind as'
      },
      pods: {
        title: 'AI models on GPU pods',
        text: "I work on the self-hosting of NotChatbot's models: scaling, metrics and dashboards.",
        label: 'With'
      }
    },
    trip: {
      open: 'Inside the CRM I lead',
      note: 'I lead this AI-powered CRM. This is how a message travels.',
      stops: [
        'Someone writes',
        'It reaches the CRM and the AI prepares the answer',
        'It connects to the store'
      ]
    }
  }
}
