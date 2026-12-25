// Texts of the interactive block of each project (components/project/toys).
// Same shape in both languages: check:content compares them.
export const toys = {
  es: {
    theme: {
      title: 'Probalo en claro y en oscuro',
      label: 'Modo claro'
    },
    cube: {
      title: 'Una marca con volumen',
      label: 'Girá el cubo'
    },
    deck: {
      title: 'Un vistazo a sus piezas',
      action: 'Pasar a la siguiente'
    },
    ticket: {
      title: 'Armá una comanda',
      dishes: ['Milanesa', 'Pizza', 'Limonada'],
      table: 'Mesa 4',
      send: 'Mandar a cocina',
      sent: 'En cocina',
      open: 'Pedido abierto'
    },
    score: {
      title: 'El puntaje que logró',
      label: '100 de 100',
      caption: 'en PageSpeed Insights'
    },
    admin: {
      title: 'Del panel a la tienda',
      hint: 'Prendé o apagá una planta y mirá la tienda.',
      plants: ['Anturio', 'Potus', 'Monstera'],
      store: 'Tienda',
      empty: 'No hay plantas publicadas',
      on: 'en la tienda',
      off: 'fuera de la tienda'
    },
    care: {
      title: 'Los cuidados de un anturio',
      facts: [
        { label: 'Riego', value: 'Moderado' },
        { label: 'Luz', value: 'Sol filtrado' },
        { label: 'Época', value: 'Todo el año' },
        { label: 'Tipo', value: 'Flor ornamental' }
      ]
    },
    kana: {
      title: '¿Cómo se lee?',
      flip: 'Ver cómo se lee',
      next: 'Otra tarjeta'
    },
    notes: {
      title: 'Dejá una nota',
      label: 'Tu nota',
      placeholder: 'Escribí algo corto',
      add: 'Pegar',
      samples: ['Llamar al cliente', 'Subir los cambios']
    },
    interview: {
      title: 'Una pregunta de práctica',
      question: '¿Qué ganás al generar la página en el servidor?',
      options: [
        {
          text: 'El contenido ya viene en el HTML',
          answer: '¡Eso! Se ve antes y los buscadores lo leen sin esperar.',
          right: true
        },
        {
          text: 'El navegador ya no usa CSS',
          answer: 'No: los estilos se aplican igual. Probá otra.'
        },
        {
          text: 'La base de datos anda más rápido',
          answer: 'No necesariamente: la consulta es la misma. Probá otra.'
        }
      ]
    },
    routes: {
      title: 'Algunas rutas de la API',
      list: [
        {
          method: 'GET',
          path: '/api/topics/all',
          text: 'Trae todos los temas del foro.'
        },
        {
          method: 'POST',
          path: '/api/topics/create',
          text: 'Crea un tema nuevo.'
        },
        {
          method: 'PUT',
          path: '/api/topics/{topicId}',
          text: 'Actualiza un tema.'
        },
        {
          method: 'DELETE',
          path: '/api/comments/{commentId}',
          text: 'Borra un comentario.'
        }
      ]
    },
    stay: {
      title: 'Calculá una estadía',
      from: 'Entrada',
      to: 'Salida',
      one: '1 noche',
      many: '{count} noches',
      wrong: 'La salida tiene que ser después de la entrada'
    },
    finder: {
      title: 'Probá los filtros',
      all: 'Todas',
      house: 'Casas',
      flat: 'Departamentos',
      rooms: '3 ambientes o más',
      one: '1 propiedad',
      many: '{count} propiedades',
      homes: [
        { type: 'house', rooms: 4, text: 'Casa, 4 ambientes' },
        { type: 'flat', rooms: 2, text: 'Departamento, 2 ambientes' },
        { type: 'house', rooms: 2, text: 'Casa, 2 ambientes' },
        { type: 'flat', rooms: 3, text: 'Departamento, 3 ambientes' }
      ]
    },
    pokedex: {
      title: 'Una vuelta por Kanto',
      prev: 'Anterior',
      next: 'Siguiente',
      list: [
        { name: 'Bulbasaur', type: 'Planta y veneno' },
        { name: 'Ivysaur', type: 'Planta y veneno' },
        { name: 'Venusaur', type: 'Planta y veneno' },
        { name: 'Charmander', type: 'Fuego' },
        { name: 'Charmeleon', type: 'Fuego' },
        { name: 'Charizard', type: 'Fuego y volador' },
        { name: 'Squirtle', type: 'Agua' },
        { name: 'Wartortle', type: 'Agua' },
        { name: 'Blastoise', type: 'Agua' }
      ]
    },
    converter: {
      title: 'Convertí algo',
      kind: 'Qué convertir',
      amount: 'Cantidad',
      kinds: [
        { id: 'length', text: 'Kilómetros a millas', unit: 'mi' },
        { id: 'temperature', text: 'Celsius a Fahrenheit', unit: '°F' },
        { id: 'time', text: 'Horas a minutos', unit: 'min' },
        { id: 'area', text: 'Metros² a pies²', unit: 'ft²' }
      ]
    },
    cipher: {
      title: 'Encriptá un mensaje',
      label: 'Tu mensaje',
      sample: 'hola mundo',
      encode: 'Encriptar',
      decode: 'Desencriptar',
      result: 'Resultado'
    }
  },
  en: {
    theme: {
      title: 'Try it in light and dark',
      label: 'Light mode'
    },
    cube: {
      title: 'A brand with volume',
      label: 'Turn the cube'
    },
    deck: {
      title: 'A look at her work',
      action: 'Go to the next one'
    },
    ticket: {
      title: 'Put an order together',
      dishes: ['Schnitzel', 'Pizza', 'Lemonade'],
      table: 'Table 4',
      send: 'Send to the kitchen',
      sent: 'In the kitchen',
      open: 'Open order'
    },
    score: {
      title: 'The score it reached',
      label: '100 out of 100',
      caption: 'on PageSpeed Insights'
    },
    admin: {
      title: 'From the panel to the store',
      hint: 'Turn a plant on or off and watch the store.',
      plants: ['Anthurium', 'Pothos', 'Monstera'],
      store: 'Store',
      empty: 'No plants published',
      on: 'in the store',
      off: 'out of the store'
    },
    care: {
      title: 'How to care for an anthurium',
      facts: [
        { label: 'Water', value: 'Moderate' },
        { label: 'Light', value: 'Filtered sun' },
        { label: 'Season', value: 'All year round' },
        { label: 'Type', value: 'Ornamental flower' }
      ]
    },
    kana: {
      title: 'How do you read it?',
      flip: 'See how it is read',
      next: 'Another card'
    },
    notes: {
      title: 'Leave a note',
      label: 'Your note',
      placeholder: 'Write something short',
      add: 'Pin it',
      samples: ['Call the client', 'Push the changes']
    },
    interview: {
      title: 'A practice question',
      question: 'What do you gain by rendering the page on the server?',
      options: [
        {
          text: 'The content is already in the HTML',
          answer: 'Right! It shows sooner and search engines read it at once.',
          right: true
        },
        {
          text: 'The browser no longer uses CSS',
          answer: 'No: styles still apply. Try another one.'
        },
        {
          text: 'The database gets faster',
          answer: 'Not necessarily: the query is the same. Try another one.'
        }
      ]
    },
    routes: {
      title: 'Some of the API routes',
      list: [
        {
          method: 'GET',
          path: '/api/topics/all',
          text: 'Returns every topic in the forum.'
        },
        {
          method: 'POST',
          path: '/api/topics/create',
          text: 'Creates a new topic.'
        },
        {
          method: 'PUT',
          path: '/api/topics/{topicId}',
          text: 'Updates a topic.'
        },
        {
          method: 'DELETE',
          path: '/api/comments/{commentId}',
          text: 'Deletes a comment.'
        }
      ]
    },
    stay: {
      title: 'Work out a stay',
      from: 'Check-in',
      to: 'Check-out',
      one: '1 night',
      many: '{count} nights',
      wrong: 'Check-out has to be after check-in'
    },
    finder: {
      title: 'Try the filters',
      all: 'All',
      house: 'Houses',
      flat: 'Apartments',
      rooms: '3 rooms or more',
      one: '1 property',
      many: '{count} properties',
      homes: [
        { type: 'house', rooms: 4, text: 'House, 4 rooms' },
        { type: 'flat', rooms: 2, text: 'Apartment, 2 rooms' },
        { type: 'house', rooms: 2, text: 'House, 2 rooms' },
        { type: 'flat', rooms: 3, text: 'Apartment, 3 rooms' }
      ]
    },
    pokedex: {
      title: 'A walk around Kanto',
      prev: 'Previous',
      next: 'Next',
      list: [
        { name: 'Bulbasaur', type: 'Grass and poison' },
        { name: 'Ivysaur', type: 'Grass and poison' },
        { name: 'Venusaur', type: 'Grass and poison' },
        { name: 'Charmander', type: 'Fire' },
        { name: 'Charmeleon', type: 'Fire' },
        { name: 'Charizard', type: 'Fire and flying' },
        { name: 'Squirtle', type: 'Water' },
        { name: 'Wartortle', type: 'Water' },
        { name: 'Blastoise', type: 'Water' }
      ]
    },
    converter: {
      title: 'Convert something',
      kind: 'What to convert',
      amount: 'Amount',
      kinds: [
        { id: 'length', text: 'Kilometers to miles', unit: 'mi' },
        { id: 'temperature', text: 'Celsius to Fahrenheit', unit: '°F' },
        { id: 'time', text: 'Hours to minutes', unit: 'min' },
        { id: 'area', text: 'Square meters to square feet', unit: 'ft²' }
      ]
    },
    cipher: {
      title: 'Encrypt a message',
      label: 'Your message',
      sample: 'hello world',
      encode: 'Encrypt',
      decode: 'Decrypt',
      result: 'Result'
    }
  }
}
