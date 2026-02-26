import type { Character } from "../types/character"
import "./Card.css"

interface Props {
  character: Character
}

const statusColor: Record<string, string> = {
  Alive: "#55cc44",
  Dead: "#d63d2e",
  unknown: "#9e9e9e",
}

function Card({ character }: Props) {
  const { name, status, image } = character

  return (
    <div className="card">
      <img src={image} alt={name} className="card-img" />
      <div className="card-info">
        <h2 className="card-name">{name}</h2>
        <div className="card-status">
          <span
            className="status-dot"
            style={{ backgroundColor: statusColor[status] ?? "#9e9e9e" }}
          />
          <span style={{ color: statusColor[status] ?? "#9e9e9e" }}>{status}</span>
        </div>
      </div>
    </div>
  )
}

export default Card