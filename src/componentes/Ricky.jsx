import useRickAndMorty from "../hooks/useRickAndMorty"
import { Link } from "react-router-dom"

const Ricky = () => {
  const { personajes, loading, error } = useRickAndMorty()
  

  if (loading) return <h2>Cargando...</h2>
  if (error) return <h2>{error}</h2>
  console.log('toda la api',personajes)

  return (
    <div style={{display:'flex',flexWrap:'wrap', justifyContent:'space-around'}}>
      {personajes.map((item) => (
        <div key={item.id}>
          <p>{item.name}</p>
          <div>
          <img src={item.image} alt="" />

          </div>

          <Link to={`/ricky/${item.id}`}>
            detalle
          </Link>
        </div>
      ))}
    </div>
  )
}

export default Ricky
