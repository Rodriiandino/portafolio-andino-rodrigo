// Texts of the Skills section that go with data: the name of each area of
// skills.js, a sentence for what the lights of a technology cannot tell, the
// code reviewer he built and the trip of a message through NotChatbot (its
// stops are in data/stack.js). The sentences say what a technology is there for,
// not the detail of his work on it: any list of it would fall short.
// Same shape in both languages: check:content compares them.
export const stack = {
  es: {
    areas: {
      channels: 'Redes sociales',
      stores: 'Tiendas online',
      aiAgents: 'IA & Agentes',
      frontEnd: 'Front-end',
      backEnd: 'Back-end',
      databases: 'Bases de datos',
      infrastructure: 'Infraestructura',
      else: 'Herramientas'
    },
    // For the ones of an area without a sentence of their own
    areaNotes: {
      channels: 'Un canal del CRM que lidero.',
      stores: 'Se conecta con el CRM que lidero.'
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
      MotherDuck: 'Analítica sobre bases OLAP.'
    },
    // Something of his own, in view under the panel
    feat: {
      title: 'Creé un revisor de código con IA',
      text: 'Revisa los pull requests, al estilo de Greptile. Lo hice en NotChatbot.'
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
      frontEnd: 'Front-end',
      backEnd: 'Back-end',
      databases: 'Databases',
      infrastructure: 'Infrastructure',
      else: 'Tools'
    },
    areaNotes: {
      channels: 'A channel of the CRM I lead.',
      stores: 'It connects to the CRM I lead.'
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
      MotherDuck: 'Analytics on OLAP databases.'
    },
    feat: {
      title: 'I built an AI code reviewer',
      text: 'It reviews pull requests, in the style of Greptile. I made it at NotChatbot.'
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
