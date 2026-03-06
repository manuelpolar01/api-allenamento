import { Link } from "react-router-dom"
import useFecth from "../hooks/useFecth"

const Normales = () => {
  const { characters} = useFecth()

  const normales = characters.filter(item => {
    if (!item.race) return true
    return item.race.toLowerCase() !== 'saiyan'
  })

  return (
   
    <div style={{display:'flex',justifyContent:'space-around',flexWrap:'wrap'}}>
      {normales.length === 0 && <p>No hay personajes normales</p>}

      {normales.map(item => (
        <div style={{backgroundColor:"yellow", border:'solid black'}} key={item.id}>
          <img style={{width:'18rem',height:'18rem'}}src={item.image}alt="" />
           <p>{item.name}</p>
           <Link className="btn btn-primary" to={`/normales/${item.id}`}>VER MAS</Link>
        </div>
      ))}
    </div>
  )
}



export default Normales
