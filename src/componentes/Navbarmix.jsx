
import {  Link, NavLink} from 'react-router-dom'
const Navbarmix = () => {
  return (
    <div style={{ color:'white',display:'flex',flexWrap:'wrap', justifyContent:'space-between', alignItems:'center', padding:'10px 5%',backgroundColor:'blueviolet'}}>

      <nav style={{listStyle:'none', display:'flex', gap:'50px'}}>
       
          <span>🥑</span>
     
        <NavLink style ={{color:'yellow',textDecoration:'none'}}to={'/'}>home </NavLink>
        <NavLink style ={{color:'yellow',textDecoration:'none'}}to={'/todos'}>dragon ball </NavLink>
         <NavLink style ={{color:'yellow',textDecoration:'none'}}to={'/normales'}>normales </NavLink>
         <NavLink style ={{color:'yellow',textDecoration:'none'}}to={'/saiyans'}>saiyans </NavLink>
         <NavLink style ={{color:'yellow',textDecoration:'none'}}to={'/ricky'}>rickandmortyapi </NavLink>
         <NavLink style ={{color:'yellow',textDecoration:'none'}}to={'/status/alive'}>vivos de rickyM </NavLink>
         <NavLink style ={{color:'yellow',textDecoration:'none'}}to={'/status/dead'}>muertos de rickyM </NavLink>
        

        
       
      </nav>
      <div>
         <p>🛒</p>
      </div>
    </div>
  )
}

export default Navbarmix
