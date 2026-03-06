import { useState, useEffect, useContext } from 'react';
import useFecth from '../hooks/useFecth';
import ContadorNuevo from './ContadorNuevo';
import { CartContext } from '../contexto/CartContext';
import { NuevoCartContext } from '../contextonuevo/NuevoCartContext';

const Detalle = () => {
  const { characters } = useFecth();
  const [persona, setPersona] = useState(null);
const{cart, addToCart}= useContext(NuevoCartContext)

console.log(cart)
const onAdd =(cantidad)=>{
addToCart(persona,cantidad)
}
console.log(persona)


  useEffect(() => {
    if (characters?.length) {
      const solovegeta = characters.find(item => item.name === 'Vegeta');
      setPersona(solovegeta);
    }
  }, [characters]);

  if (!persona) return <p>Cargando...</p>; // mientras llega el personaje

  return (
    <div>
      <img style={{ width: '8rem' }} src={persona.image} alt={persona.name} />
      <p>{persona.name}</p>
      <ContadorNuevo onAdd={onAdd}/>
    </div>
  );
};

export default Detalle;
