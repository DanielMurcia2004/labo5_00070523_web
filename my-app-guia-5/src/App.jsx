import { useState } from 'react'
import './App.css'
export function getImageUrl(person) {
  return person.imageUrl;
}


function MyButton({ count, fn }) {
  return (
    <button onClick={fn}>Soy un botón custom y mi cuenta es: {count}</button>
  )
}

function Avatar({ person, size = 80 }) {
  return (
    <img
      className="avatar"
      src={getImageUrl(person)}
      alt={person.name}
      width={size}
      height={size}
    />
  )
}

export default function Profile() {
  const people = [
    { name: "Ruperto", imageUrl: "https://img.freepik.com/vector-premium/diseno-avatar-persona_24877-38137.jpg", size: 100 },
    { name: "Norberto", imageUrl: "https://img.freepik.com/vetores-premium/homem-jovem-avatar-personagem-vector-ilustracao-design_24877-18550.jpg?w=2000", size: 80},
    { name: "Messi", imageUrl: "https://wallpapercave.com/wp/wp9512072.jpg", size: 50 }
  ]

  return (
    <div className="App">
      {people.map((p, index) => (
        <Avatar key={index} person={p} size={p.size} />
      ))}
    </div>
  )
}


