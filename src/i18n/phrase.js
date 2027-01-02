// The phrase of the bento: each verb opens something of Rodrigo's. The words
// between brackets are the verbs, in the order of `rooms`.
//
// `favorites` is for what he chooses to share, and shows up only when it has
// something: { kind: 'Libro', name: 'Título', by: 'Autor' }. Never made up, and
// the same ones in both languages (check:content compares the shape).
//
// `links`: a section or an item of the home (`#…`), or a project by its `toy`.
// `action`: something of the site itself, dom/phrase.js does it.
export const phrase = {
  es: {
    quote:
      '“Hay que [trabajar], hay que [aprender], hay que [comer], hay que [descansar], y también hay que [jugar]”',
    author: 'Maestro Roshi',
    hint: 'Ver qué hago yo',
    rooms: [
      {
        id: 'work',
        title: 'Trabajar',
        text: 'Lidero el desarrollo de un CRM con IA en NotChatbot. También hago proyectos freelance.',
        links: [
          { to: '#experience', label: 'Mi experiencia' },
          { to: '#projects', label: 'Mis proyectos' }
        ],
        favorites: []
      },
      {
        id: 'learn',
        title: 'Aprender',
        text: 'Me recibí con un sistema RAG con agentes de IA. Y en el trabajo doy clases internas sobre herramientas, seguridad y buenas prácticas.',
        links: [
          { to: '#exp-carrera', label: 'Mi carrera' },
          { to: '#skills', label: 'Con qué trabajo' }
        ],
        favorites: []
      },
      {
        id: 'eat',
        title: 'Comer',
        text: 'De la comida se ocupan otros. Yo hice el sistema que ordena las comandas.',
        links: [{ project: 'ticket', label: 'Ver Omni Resto' }],
        favorites: []
      },
      {
        id: 'rest',
        title: 'Descansar',
        text: 'Con la luz baja se descansa mejor.',
        links: [],
        action: {
          name: 'theme',
          off: 'Apagar la luz',
          on: 'Prender la luz'
        },
        favorites: []
      },
      {
        id: 'play',
        title: 'Jugar',
        text: 'Me gustan Star Wars y la fantasía oscura. Por eso este sitio tiene otro mundo adentro.',
        links: [],
        action: {
          name: 'style',
          off: 'Entrar al mundo pixel',
          on: 'Volver al clásico'
        },
        favorites: []
      }
    ]
  },
  en: {
    quote:
      '“You have to [work], you have to [learn], you have to [eat], you have to [rest], and you also have to [play]”',
    author: 'Master Roshi',
    hint: 'See what I do',
    rooms: [
      {
        id: 'work',
        title: 'Work',
        text: 'I lead the development of an AI-powered CRM at NotChatbot. I also take on freelance projects.',
        links: [
          { to: '#experience', label: 'My experience' },
          { to: '#projects', label: 'My projects' }
        ],
        favorites: []
      },
      {
        id: 'learn',
        title: 'Learn',
        text: 'I graduated with a RAG system that uses AI agents. At work, I teach internal classes on tools, security and good practices.',
        links: [
          { to: '#exp-carrera', label: 'My degree' },
          { to: '#skills', label: 'What I work with' }
        ],
        favorites: []
      },
      {
        id: 'eat',
        title: 'Eat',
        text: 'I leave the cooking to others. I built the system that keeps their orders straight.',
        links: [{ project: 'ticket', label: 'See Omni Resto' }],
        favorites: []
      },
      {
        id: 'rest',
        title: 'Rest',
        text: 'It is easier to rest with the lights down.',
        links: [],
        action: {
          name: 'theme',
          off: 'Turn off the light',
          on: 'Turn on the light'
        },
        favorites: []
      },
      {
        id: 'play',
        title: 'Play',
        text: 'I like Star Wars and dark fantasy. That is why this site has another world inside.',
        links: [],
        action: {
          name: 'style',
          off: 'Enter the pixel world',
          on: 'Back to classic'
        },
        favorites: []
      }
    ]
  }
}
