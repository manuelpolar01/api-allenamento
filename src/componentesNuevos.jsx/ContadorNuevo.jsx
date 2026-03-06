import React, { useState } from 'react'

const ContadorNuevo = ({onAdd}) => {
    const[count,setCount]= useState(1)
     const sumar = () =>{
        if(count < 10) {
            setCount(count + 1)}
            console.log('aca sumas',count)
     }
     const restar =()=>{
        if(count > 0){
            setCount( count -1)
        }

     }

   
  return (
    <div>

      <button className='btn btn-primary' onClick={sumar}> + </button>
      <span>{count}</span>
      <button className='btn btn-primary' onClick={restar}> - </button>
      <div>
         <button  onClick={()=>{onAdd(count)}}> comprar</button>
      </div>
    </div>
  )
}

export default ContadorNuevo
