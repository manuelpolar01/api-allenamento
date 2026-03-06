import { useState } from "react"



const ItemCount = ({onAdd}) => {
    const[count, setCount]=useState(1)
    console.log(count)


const sumar =()=>{
    if(count > 0)
      {
    setCount(count + 1)
     }
    }

   
   const restar = ()=>{
    if(count > 1){
        setCount(count -1)}
   } 
     
  return (
    <div>
     <button className="btn btn-primary" onClick={sumar}> + </button>
     <span >{count}</span>
     <button className="btn btn-danger" onClick={restar}> - </button>
     <div>
       <button onClick={()=>onAdd(count)}>comprar</button>
     </div>
   </div>
  )
}

export default ItemCount
