

import './App.css'



import 'bootstrap/dist/css/bootstrap.min.css';
import Navbarmix from './componentes/Navbarmix';
import Normales from './componentes/Normales';
import Todos from './componentes/Todos';
import Saygian from './componentes/Saygian';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Callmain from './componentes/Callmain';
import Detail from './componentes/Detail';
import InputPrueba from './componentes/InputPrueba';
import { CartProvider } from './contexto/CartContext';
import Ricky from './componentes/Ricky';
import ItemDetailConteiner from './componentes/ItemDetailConteiner';
import AliveDiRickyContainer from './componentes/AliveDiRickyContainer';
import CardItem from './componentes/CardItem';





function App() {
  return (
  
    <CartProvider>
    { /*<NuevoCarProvider>
       <Detalle/>

     </NuevoCarProvider>*/}
    
   

    <InputPrueba />
    
    <BrowserRouter>
    
        <Navbarmix />
        <Routes>
          <Route path='/' element={<Callmain />} />
          <Route path='/todos' element={<Todos />} />
          <Route path='/normales' element={<Normales />} />
          <Route path='/normales/:caca' element={<Detail />} />
          <Route path='/saiyans' element={<Saygian />} />
          <Route path='/saiyans/:caca' element={<Detail />} />

<Route path="/ricky" element={<Ricky />} />
<Route path="/ricky/:id" element={<ItemDetailConteiner />} />

<Route path="/statusvivos" element={<AliveDiRickyContainer />} />
<Route path="/statusvivos/:id" element={<CardItem />} />


<Route path="/status/:status" element={<AliveDiRickyContainer />} />
<Route path="/status/:status/:id" element={<CardItem />} />






        </Routes>
      </BrowserRouter>
   </CartProvider>
  );
}


export default App
