import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

const useRickAndMorty = () => {
  const [personajes, setPersonajes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const { id } = useParams()

  useEffect(() => {
    let url = ""

    if (id) {
      url = `https://rickandmortyapi.com/api/character/${id}`
    } else {
      url = "https://rickandmortyapi.com/api/character"
    }



    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (id) {
          setPersonajes([data]) // lo convertimos en array
        } else {
          setPersonajes(data.results)
        }
        setLoading(false)
      })
      .catch((err) => {
        console.log(err)
        setError("Hubo un error al cargar los datos")
        setLoading(false)
      })

  }, [id])
 

  return { personajes, loading, error }
}

export default useRickAndMorty

//CON ASYNC
//import { useEffect, useState } from "react"
//import { useParams } from "react-router-dom"
//
//const useRickAndMorty = () => {
//  const [personajes, setPersonajes] = useState([])
//  const { id } = useParams()
//
//  useEffect(() => {
//    const getApi = async () => {
//      try {
//        let url = ""
//
//        if (id) {
//          // Si hay id → trae un solo personaje
//          url = `https://rickandmortyapi.com/api/character/${id}`
//        } else {
//          // Si no hay id → trae todos
//          url = "https://rickandmortyapi.com/api/character"
//        }
//
//        const res = await fetch(url)
//        const data = await res.json()
//
//        if (id) {
//          // Cuando es uno solo lo convertimos en array
//          setPersonajes([data])
//        } else {
//          setPersonajes(data.results)
//        }
//
//      } catch (error) {
//        console.log(error)
//      }
//    }
//
//    getApi()
//  }, [id])
//
//  return { personajes }
//}
//
//export default useRickAndMorty

