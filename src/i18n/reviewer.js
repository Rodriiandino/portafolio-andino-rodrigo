// Texts of the page about the AI code reviewer. It is an internal tool of the
// company he works for: they say WHAT it does, never how it is built, what it
// runs on, its numbers or anything of a client. Any change here needs his OK.
// Same shape in both languages: check:content compares them.
export const reviewer = {
  es: {
    seo: {
      title: 'Revisor de código con IA | Rodrigo Andino',
      description:
        'Qué es el revisor de código con IA que creó Rodrigo Andino para el equipo de NotChatbot: revisa, comprueba, desarrolla y deja la decisión en una persona.'
    },
    title: 'Un revisor de código con IA',
    tagline: 'Lo creé para el equipo de desarrollo de NotChatbot',
    lead: 'Revisa un cambio, comprueba que cumpla lo que se pidió y da su veredicto. También puede hacer el desarrollo. La decisión queda en una persona.',
    does: {
      title: 'Qué hace',
      items: [
        {
          title: 'Revisa y da un veredicto',
          text: 'Lee el cambio, lo valida contra lo que se pidió y dice si está listo o qué le falta.'
        },
        {
          title: 'También desarrolla',
          text: 'Puede tomar un pedido y hacer el cambio, además de opinar sobre el de otra persona.'
        },
        {
          title: 'Se adapta al equipo',
          text: 'Trabaja con las reglas y los valores de quienes lo usan.'
        },
        {
          title: 'Entiende el negocio',
          text: 'Un cambio puede andar y no ser lo que hacía falta. Por eso también tiene en cuenta para qué se pidió.'
        },
        {
          title: 'Decide una persona',
          text: 'La IA revisa, avisa y recomienda. Una persona puede intervenir y tiene la última palabra (human in the loop).'
        }
      ]
    },
    demo: {
      title: 'Probalo: la decisión es tuya',
      note: 'Ejemplo inventado, para mostrar la idea. No es la herramienta real.',
      request: { label: 'El pedido', text: 'Envío gratis desde $50.000.' },
      change: 'El cambio',
      checks: 'La revisión',
      rule: 'Respeta las reglas del equipo.',
      missing:
        'Una compra de $50.000 justos paga envío, y el pedido dice «desde».',
      solved: 'Una compra de $50.000 justos ya tiene envío gratis.',
      good: 'Bien',
      bad: 'A corregir',
      verdicts: {
        found: {
          title: 'Todavía no está listo',
          text: 'El código funciona, pero no hace lo que se pidió.'
        },
        fixed: {
          title: 'Listo para aprobar',
          text: 'Corregido y revisado otra vez. Falta tu decisión.'
        },
        approved: {
          title: 'Aprobado por vos',
          text: 'La IA lo revisó y lo corrigió. La decisión fue tuya.'
        },
        forced: {
          title: 'Aprobado por vos, con un aviso',
          text: 'La IA recomendaba corregirlo. Lo viste y decidiste seguir igual.'
        }
      },
      fix: 'Pedir la corrección',
      force: 'Aprobar igual',
      approve: 'Aprobar',
      again: 'Empezar de nuevo'
    },
    limits: {
      title: 'Hasta dónde cuento',
      text: 'Es una herramienta interna de NotChatbot, así que acá explico qué hace y no cómo está hecha. Lo que sí se puede mirar es cómo trabajo con agentes de IA en un proyecto mío: las reglas, los revisores y los controles de este portafolio son públicos.',
      link: 'Ver la configuración en GitHub'
    },
    contact: {
      title: '¿Querés hablar de esto?',
      text: 'Escribime y lo charlamos.',
      button: 'Escribime',
      subject: 'Vi tu revisor de código con IA'
    },
    card: 'Ver qué hace'
  },
  en: {
    seo: {
      title: 'AI code reviewer | Rodrigo Andino',
      description:
        'What the AI code reviewer Rodrigo Andino built for the NotChatbot team is: it reviews, validates and develops, and leaves the decision to a person.'
    },
    title: 'An AI code reviewer',
    tagline: 'I built it for the development team at NotChatbot',
    lead: 'It reviews a change, checks that it does what was asked and gives its verdict. It can also do the development. The decision stays with a person.',
    does: {
      title: 'What it does',
      items: [
        {
          title: 'Reviews and gives a verdict',
          text: 'It reads the change, validates it against the request and says whether it is ready or what is missing.'
        },
        {
          title: 'It develops too',
          text: 'It can take a request and make the change, besides commenting on someone else’s.'
        },
        {
          title: 'Adapts to the team',
          text: 'It works with the rules and values of the people who use it.'
        },
        {
          title: 'Understands the business',
          text: 'A change can work and still not be what was needed. So it also considers why it was asked for.'
        },
        {
          title: 'A person decides',
          text: 'The AI reviews, warns and recommends. A person can step in and has the last word (human in the loop).'
        }
      ]
    },
    demo: {
      title: 'Try it: the decision is yours',
      note: 'A made-up example, to show the idea. It is not the real tool.',
      request: { label: 'The request', text: 'Free shipping from $50,000.' },
      change: 'The change',
      checks: 'The review',
      rule: 'It follows the rules of the team.',
      missing:
        'An order of exactly $50,000 pays for shipping, and the request says “from”.',
      solved: 'An order of exactly $50,000 now ships for free.',
      good: 'Good',
      bad: 'To fix',
      verdicts: {
        found: {
          title: 'Not ready yet',
          text: 'The code works, but it does not do what was asked.'
        },
        fixed: {
          title: 'Ready to approve',
          text: 'Fixed and reviewed again. Your decision is missing.'
        },
        approved: {
          title: 'Approved by you',
          text: 'The AI reviewed it and fixed it. The decision was yours.'
        },
        forced: {
          title: 'Approved by you, with a warning',
          text: 'The AI recommended fixing it. You saw that and chose to go on.'
        }
      },
      fix: 'Ask for the fix',
      force: 'Approve anyway',
      approve: 'Approve',
      again: 'Start over'
    },
    limits: {
      title: 'How much I tell',
      text: 'It is an internal tool of NotChatbot, so here I explain what it does and not how it is made. What you can look at is how I work with AI agents on a project of my own: the rules, reviewers and checks of this portfolio are public.',
      link: 'See the setup on GitHub'
    },
    contact: {
      title: 'Want to talk about this?',
      text: 'Write to me and let’s talk.',
      button: 'Write to me',
      subject: 'I saw your AI code reviewer'
    },
    card: 'See what it does'
  }
}
