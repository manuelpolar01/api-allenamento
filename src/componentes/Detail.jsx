import { useContext, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ItemCount from './ItemCount'
import { CartContext } from '../contexto/CartContext'  


const Detail = () => {
  const [character, setCharacter] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const[purchase, setPurchase]= useState(false)
 const { caca }=useParams()

 const{cart,addToCart} =useContext(CartContext)
 console.log(cart)

 const onAdd =(cantidad)=>{
addToCart(character,cantidad)
setPurchase(true)
 }

  useEffect(() => {
    const getCharacter = async (caca) => {
      try {
        const res = await fetch(`https://dragonball-api.com/api/characters/${caca}`)
        const data = await res.json()
        setCharacter(data)
      } catch (err) {
        setError(err)
      } finally {
        setLoading(false)
      }
    }

    getCharacter(caca)
  }, [caca])

  if (loading) return <p>Cargando...</p>
  if (error) return <p>Error</p>

  return (
    <div style={{backgroundColor:'black',color:'white'}}>
      
      <p>{character.name}</p>
      <p>{character.description}</p>
      {purchase? 
      <div style={{display:'flex',justifyContent:'space-between'}}>
        <Link className='btn btn-danger' to ={'/cart'}>ir al carrito</Link>
        <Link className='btn btn-danger' to ={'/'}> seguir comprando</Link>

      </div>:<ItemCount onAdd ={onAdd}/>}
      
    </div>
  )
}

export default Detail
