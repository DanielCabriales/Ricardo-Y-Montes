import { useEffect, useState } from "react"
import type { Character } from "../types/character"

const useCharacters = () => {
  const [characters, setCharacters] = useState<Character[]>([])

  const traerPersonajes = async () => {
    try {
      const respuesta = await fetch("https://rickandmortyapi.com/api/character")
      const datos = await respuesta.json()

      const listado: Character[] = datos.results.map((c: any) => ({
        id: c.id,
        name: c.name,
        status: c.status,
        species: c.species,
        gender: c.gender,
        origin: c.origin.name,
        location: c.location.name,
        image: c.image,
      }))

      setCharacters(listado)
    } catch (error) {
      console.error("Error al traer los personajes", error)
    }
  }

  useEffect(() => {
    traerPersonajes()
  }, [])

  return { characters }
}

export default useCharacters