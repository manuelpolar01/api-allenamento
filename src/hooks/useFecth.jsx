import React, { useEffect, useState } from 'react'

const useFecth = () => {
    const[characters,setCharacers]=useState([])
    const[loading,setLoading]=useState(true)
    const[error,setError]= useState(null)

    useEffect(()=>{
const getCharacters =async () => {
    try {
        const res = await fetch('https://dragonball-api.com/api/characters')
        const resolve = await res.json()
        setCharacers(resolve.items)
    } catch (error) {
        
        setError(error)
    }
    finally{ setLoading(false)
    }
}
getCharacters()
    },[])
    
  return {characters,error,loading}
}

export default useFecth
