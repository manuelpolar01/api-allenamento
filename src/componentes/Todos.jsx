
import useFecth from '../hooks/useFecth'
import {  Card, CardTitle } from 'react-bootstrap'
import { Link } from 'react-router-dom'




const Todos = () => {
    const {characters, error,loading} =useFecth()
    if(loading){
        return <p>caargando todos</p>
    }
    if(error){
        return <p>error</p>
    }
    
  return (
    <div style={{display:'flex',flexWrap:'wrap',justifyContent:'space-around'}} >
      {characters.map(item =>(
        <div key={item.id}>
            <Card style={{border:'solid black', backgroundColor:'pink',width:'18rem'}}>
                <CardTitle> { item.name}</CardTitle>
                <img style={{height:'18rem',width:'18rem'}} src={item.image} alt="" />
                <a href="">ver</a>
    
                
            
            </Card>
        </div>
      ))}
    </div>
  )
}

export default Todos
