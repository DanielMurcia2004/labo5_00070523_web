const estanteria = {
  libros: [
    {
      nombre: 'El caballero oscuro',
      autor: 'Frank Miller',
      leido: true
    },
    {
      nombre: 'Harry Potter y el caliz de fuego',
      autor: 'J.K. Rowling',
      leido: false
    },
    {
      nombre: 'El ingenioso Hidalgo Don Quijote de la Mancha',
      autor: 'Miguel de Cervantes',
      leido: true
    },
    {
      nombre: 'Berserk',
      autor: 'Kentaro Miura',
      leido: false
    },
    {
      nombre: 'Iliada',
      autor: 'Homero',
      leido: true
    }
  ]
}

for (let i = 0; i < estanteria.libros.length; i++) {
  const libro = estanteria.libros[i]
  if (libro.leido) {
    console.log(`Ya has leído "${libro.nombre}" de ${libro.autor}`)
  } else {
    console.log(`Aún no has leído "${libro.nombre}" de ${libro.autor}`)
  }
}

function sugerirLibro() {
  const noLeidos = estanteria.libros.filter(libro => !libro.leido)
  const aleatorio = Math.floor(Math.random() * noLeidos.length)
  const libroSugerido = noLeidos[aleatorio]
  console.log(`¿Por qué no lees "${libroSugerido.nombre}" de ${libroSugerido.autor}?`)
}