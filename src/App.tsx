import Card from "./components/card"
import useCharacters from "./hooks/useCharacters"
import "./App.css"

function App() {
  const { characters } = useCharacters()

  return (
    <>
      <h1>Rick & Morty</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "center" }}>
        {characters.map(c => (
          <Card key={c.id} character={c} />
        ))}
      </div>
    </>
  )
}

export default App