// Texts of the Skills section that go with data: the name of each area of
// skills.js, one sentence per technology for what its lights cannot tell, and
// the trip of a message through NotChatbot (its stops are in data/stack.js).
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
      else: 'Herramientas'
    },
    notes: {
      RAG: 'Es el tema de la tesis, aprobada con 10.',
      'AI Agents':
        'En la tesis buscan, organizan y crean material desde el chat. En el trabajo, el equipo que lidero los sumó a sus procesos.',
      MCP: 'El equipo que lidero lo sumó a sus procesos.',
      Convex: 'Participé en la migración a tiempo real en NotChatbot.',
      WhatsApp: 'Un canal del CRM que lidero.',
      Instagram: 'Un canal del CRM que lidero.',
      'Meta API': 'Participé en el mantenimiento y la mejora de sus webhooks.',
      'Tienda Nube':
        'Participé en el mantenimiento y la mejora de la integración.',
      Shopify: 'Participé en el mantenimiento y la mejora de la integración.',
      WooCommerce:
        'Participé en el mantenimiento y la mejora de la integración.',
      VTEX: 'Participé en el mantenimiento y la mejora de la integración.',
      Webhooks: 'Conectan el CRM con las redes y las tiendas.',
      npm: 'Creé y publiqué paquetes propios para el equipo.',
      MotherDuck: 'Participo en la analítica sobre bases OLAP.'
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
      else: 'Tools'
    },
    notes: {
      RAG: 'It is the subject of the thesis, graded 10 out of 10.',
      'AI Agents':
        'In the thesis they search, organize and create material from the chat. At work, the team I lead added them to its workflows.',
      MCP: 'The team I lead added it to its workflows.',
      Convex: "I took part in NotChatbot's migration to real-time data.",
      WhatsApp: 'A channel of the CRM I lead.',
      Instagram: 'A channel of the CRM I lead.',
      'Meta API': 'I helped maintain and improve its webhooks.',
      'Tienda Nube': 'I helped maintain and improve the integration.',
      Shopify: 'I helped maintain and improve the integration.',
      WooCommerce: 'I helped maintain and improve the integration.',
      VTEX: 'I helped maintain and improve the integration.',
      Webhooks: 'They connect the CRM with social networks and stores.',
      npm: 'I built and published packages for the team.',
      MotherDuck: 'I take part in the analytics on OLAP databases.'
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
