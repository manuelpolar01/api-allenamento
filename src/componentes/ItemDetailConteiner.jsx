import useRickAndMorty from "../hooks/useRickAndMorty"
import { Link } from "react-router-dom"

const ItemDetailConteiner = () => {
  const { personajes, loading, error } = useRickAndMorty()

  if (loading) return <h2>Cargando...</h2>
  if (error) return <h2>{error}</h2>

  return (
    <div>
      {personajes.map((item) => (
        <div key={item.id}>
          <h2>{item.name}</h2>
          <img src={item.image} alt={item.name} />
          <p>Status: {item.status}</p>
          <p>Species: {item.species}</p>

          <Link to="/ricky">
            <button>Volver</button>
          </Link>
        </div>
      ))}
    </div>
  )
}

export default ItemDetailConteiner
