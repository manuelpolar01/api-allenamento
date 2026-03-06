import React from 'react'
import useRickAndMorty from '../hooks/useRickAndMorty'
import { Link, useParams } from 'react-router-dom'

const CardItem = () => {
    const {personajes} = useRickAndMorty()
    const{status}= useParams()

  
    
  return (
    <div>
      
    {personajes.map(item => (
        <div key={item.id}>
            <p>{item.name}</p>
            <p>{item.status}</p>
            <p>{item.gender}</p>
            <div>
                <img src={item.image} alt="" />
            </div>
             <Link to={`/status/${status}`}>
             <button>volver</button></Link>
            
        </div>
    ))}
        

   
    </div>
  )
}

export default CardItem
