import React, { useEffect, useState } from 'react'
import useFecth from '../hooks/useFecth'
import { Link } from 'react-router-dom'

const Saygian = () => {
  const { characters, loading, error } = useFecth()
  const [saiyans, setSaiyans] = useState([])

  useEffect(() => {
    if (characters.length > 0) {
      const onlySaiyans = characters.filter(
        character => character.race === 'Saiyan'
      )
      setSaiyans(onlySaiyans)
    }
  }, [characters])

  if (loading) return <p>Cargando...</p>
  if (error) return <p>Error al cargar personajes</p>

  return (
    <div style={{display:'flex',justifyContent:'space-around'}}>
    
      {saiyans.map(saiyan => (
        <div style={{backgroundColor:'greenyellow', padding:'4rem',border:'solid black'}} key={saiyan.id}>
          <h3>{saiyan.name}</h3>
          <img src={saiyan.image} alt={saiyan.name} width="150" />
          <div>
         <Link className="btn btn-primary" to={`/saiyans/${saiyan.id}`}>VER MAS</Link>

          </div>
        </div>
      ))}
    </div>
  )
}

export default Saygian
