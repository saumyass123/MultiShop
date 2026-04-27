import React, { createContext, useState } from 'react'

export const CartContext = createContext();



const CartProvider= ({children}) => {

    // cart 
const [cart, setCart] = useState([]);

//   add to cart 
const addToCart  = (Product)=> {
  setCart((prev)=>[...prev, Product])
}
//   remove to cart /
const removeFromCart = (id)=>{
  setCart(cart.filter((item)=>item.id !== id))
}

  return (
      <CartContext.Provider  value={{cart,addToCart,removeFromCart}}>
        {children}
      </CartContext.Provider>
  )
}

export default CartProvider

