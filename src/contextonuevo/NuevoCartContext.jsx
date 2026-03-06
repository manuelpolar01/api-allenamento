import { Children, createContext, useState } from "react";

export const NuevoCartContext = createContext()

export const NuevoCarProvider = ({children})=>{
    
    const[cart,setCart] = useState([])


   const addToCart = (product) => {
    setCart((prevCart) => {
      // Si el producto ya está, solo aumenta la cantidad
      const existing = prevCart.find(item => item.id === product.id);
      if (existing) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      // Si no está, agregarlo con cantidad 1
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // Función para eliminar un producto
  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));

    return(
    <NuevoCartContext.Provider value={{cart, setCart,addToCart, removeFromCart}}>
{children}
    </NuevoCartContext.Provider>
    )
}