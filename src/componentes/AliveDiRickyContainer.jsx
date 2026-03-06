import React, { useEffect, useState } from 'react'
import useRickAndMorty from '../hooks/useRickAndMorty'
import { Link, useParams } from 'react-router-dom'



const AliveDiRickyContainer = () => {
    const{personajes} = useRickAndMorty()
    const[estado, setEstado] =useState([])
 const { status } = useParams()

useEffect(() => {
  if (!status || personajes.length === 0) return

  const filtrados = personajes.filter(
    item => item.status.toLowerCase() === status.toLowerCase()
  )

  setEstado(filtrados)
}, [status, personajes])


    

  return (
    <div>
       <div>
        {estado.map(item=>(
            <div key={item.id}>
                <p>{item.name}</p>
                <div>
                    <img src={item.image} alt="" />
                </div>
              <Link to={`/status/${status}/${item.id}`}> ver mas</Link>
            </div>
        ))}
       </div>
    </div>
  )
}

export default AliveDiRickyContainer
