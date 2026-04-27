// import React, { useState } from 'react'
// import { FaShoppingCart } from 'react-icons/fa'
// import { IoMdClose, IoMdMenu } from 'react-icons/io'
// import { NavLink, Link } from 'react-router-dom'

// function Navbar() {
//     const List = [
//       {name:"Home", path: "/"},
//       {name:"Shop", path: "/shop"},
//       {name: "ShoppingCart", path:"/shoppingCart"},
//       {name: "Contact", path: "/contact"}
//     ]

//    const [open, setOpen] = useState(false)

//    return (
//    <div className='bg-gray-800 py-2 sticky top-0 z-50 shadow-md'>
//     <div className='max-w-7xl mx-auto justify-between flex px-4'>
//      {/* logo  */}
//      <h1 className='text-4xl font-semibold text-yellow-500'>MULTI SHOP</h1>

//      {/* list  */}
//      <div className='md:flex hidden'>
//         <ul className='flex gap-10 text-white mt-2 cursor-pointer'>
//             {List.map((item,index)=> (
//             <li key={index}>
//                <NavLink
//                className={({isActive})=> 
//                   isActive ? "hover:text-gray-200" : "hover:text-yellow-500"        
//             }
//                to={item.path}
//                >
//                   {item.name}
//                </NavLink>
//                </li>
//         ))}</ul>
//   </div>
//      {/* right side  */}
//         <div className='text-yellow-500 md:flex hidden'>
//            <FaShoppingCart size={32} />
//         </div>

//    {/* mobile menu  */}
//      <button 
//      className='text-3xl md:hidden'
//      onClick={()=> setOpen(!open)}>
//   { open ?    <IoMdClose/> : <IoMdMenu/>  }
//      </button>
   
//     </div>

//    {/* mobile menu  */}
//   { open && 
//   <div className='md:hidden flex flex-col gap-4 items-center '>
//         <ul className='text-white mt-2 cursor-pointer'>
//             {List.map((item,index)=> (
//             <li key={index}>
//                <NavLink
//             className={({isActive})=> isActive ? "hover:text-gray-200" : "hover:text-yellow-500"}
//             to={item.path}>
//                {item.name}
//             </NavLink></li>
//         ))}</ul>
//   </div>
//    }
//    </div>
//     )
//    }

//    export default Navbar




import { list } from 'postcss'
import React, { useState } from 'react'
import { FaCartShopping } from 'react-icons/fa6'
import { IoMdClose, IoMdMenu } from 'react-icons/io'
import { NavLink } from 'react-router-dom'
import { useContext } from 'react'
import { CartContext } from '../context/CartContext'

function Navbar() {

   const List = [
    {name:"Home" ,path:"/"},
    {name: "Shop", path:"/shop"},
    {name: "ShoppingCart", path:"/shoppingcart"},
    {name: "Contact", path:"/contact"}
   ]

   const [open , setOpen] = useState(false);

   const {cart} = useContext(CartContext);

  return (
    <div className='bg-gray-900 py-2 sticky top-0
    z-50 shadow-md'>
      <div className='max-w-7xl mx-auto px-4 justify-between flex items-center'>
        {/* left side  */}
        <div className='text-4xl text-yellow-500 font-semibold '>
         MULTISHOP
        </div>
        {/* list  */}
       <ul className=' md:flex hidden text-yellow-500 gap-5  cursor-pointer '>
       {List.map((item, index)=> (
       <li key={index} ><NavLink 
       className={({isActive})=> isActive ? "hover:text-gray-500" : "hover:text-yellow-700"}
       to={item.path}>{item.name}</NavLink></li>
       ))}
       </ul>
       
       {/* right side  */}
      
           {/* Cart with Count */}
          <NavLink to="/cart" className="relative">
           <FaCartShopping size={32}
       className='text-yellow-600 md:flex hidden'/>

            {/* 3. Yahan cart.length check hoga */}
            {cart && cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 rounded-full">
                {cart.length}
              </span>
            )}
          </NavLink>

      

      {/* menu mobile  */}
     <button
     className=' md:hidden text-yellow-600 text-3xl'
     onClick={()=>setOpen(!open)}>
    {open ?   <IoMdClose/> : <IoMdMenu/>}
     </button>
      </div>

{/* mobile list  */}
{( open &&
  <ul className=' flex-flex-col md:hidden text-center space-y-3 text-yellow-600   cursor-pointer '>
       {List.map((item, index)=> (
        <li key={index}><NavLink
        className={({isActive})=> isActive ? "hover:text-gray-500" : "hover:text-yellow-700"}
        to={item.path}>{item.name}</NavLink></li>
       ))}
      </ul>
)}
    </div>
  )
}

export default Navbar

