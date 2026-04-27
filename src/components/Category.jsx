// import React from "react";

// const products = [
//   {
//     id: 1,
//     img: "https://images.unsplash.com/photo-1519183071298-a2962eadcbd4",
//     name: "Product Name Goes Here",
//     price: "$123.00",
//     oldPrice: "$129.00",
//   },
//   {
//     id: 2,
//     img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
//     name: "Product Name Goes Here",
//     price: "$123.00",
//     oldPrice: "$129.00",
//   },
//   {
//     id: 3,
//     img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
//     name: "Product Name Goes Here",
//     price: "$123.00",
//     oldPrice: "$129.00",
//   },
//   {
//     id: 4,
//     img: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb",
//     name: "Product Name Goes Here",
//     price: "$123.00",
//     oldPrice: "$129.00",
//   },
//   {
//     id: 5,
//     img: "https://images.unsplash.com/photo-1508615070457-7baeba4003ab",
//     name: "Product Name Goes Here",
//     price: "$123.00",
//     oldPrice: "$129.00",
//   },
//   {
//     id: 6,
//     img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
//     name: "Product Name Goes Here",
//     price: "$123.00",
//     oldPrice: "$129.00",
//   },
//   {
//     id: 7,
//     img: "https://images.unsplash.com/photo-1520975916090-3105956dac38",
//     name: "Product Name Goes Here",
//     price: "$123.00",
//     oldPrice: "$129.00",
//   },
//   {
//     id: 8,
//     img: "https://images.unsplash.com/photo-1585386959984-a4155223166f",
//     name: "Product Name Goes Here",
//     price: "$123.00",
//     oldPrice: "$129.00",
//   },
// ];

// const FeaturedProducts = () => {
//   return (
//     <div className="bg-gray-100 py-10 px-6">
//       <h2 className="text-xl font-semibold mb-6">
//         FEATURED PRODUCTS
//       </h2>

//       {/* Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
//         {products.map((item) => (
//           <div
//             key={item.id}
//             className="bg-white p-4 text-center shadow hover:shadow-lg transition"
//           >
//             <img
//               src={item.img}
//               alt=""
//               className="h-40 w-full object-contain mb-4"
//             />

//             <h3 className="text-sm font-medium">
//               {item.name}
//             </h3>

//             {/* Price */}
//             <div className="mt-2">
//               <span className="font-semibold text-black">
//                 {item.price}
//               </span>
//               <span className="line-through text-gray-400 ml-2 text-sm">
//                 {item.oldPrice}
//               </span>
//             </div>

//             {/* Stars */}
//             <div className="text-yellow-400 mt-2">
//               ⭐⭐⭐⭐⭐
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default FeaturedProducts;


// import React from 'react'
// import img1 from "../assets/cmen2.jpg"
// import img2 from "../assets/T-shirt.jpg"
// import img3 from "../assets/lamp.jpg"
// import img4 from "../assets/shoes.jpg"
// import img5 from "../assets/Aaa.jpg"
// import img6 from "../assets/Watch.jpg"
// import img7 from "../assets/top.jpg"
// import img8 from "../assets/creme.jpg"
// import { FaShoppingCart } from 'react-icons/fa'


// function Category() {

// const cards = [
//   {id:1, image:img1, name:"Product Name Goes Here", price:"123.00"},
//   {id:2, image:img2, name:"Product Name Goes Here", price:"124.00"},
//   {id:3, image:img3, name:"Product Name Goes Here", price:"125.00"},
//   {id:4, image:img4, name:"Product Name Goes Here", price:"126.00"},
//   {id:5, image:img5, name:"Product Name Goes Here", price:"127.00"},
//   {id:6, image:img6, name:"Product Name Goes Here", price:"128.00"},
//   {id:7, image:img7, name:"Product Name Goes Here", price:"129.00"},
//   {id:8, image:img8, name:"Product Name Goes Here", price:"130.00"}
//     ]

//   return (
//     <div className='bg-gray-200 py-10 px-6 '>
//       {/* headings  */}
//       <h2 className='font-semibold text-gray-700 text-3xl mb-6'>FEATURED PRODUCTS</h2>
      

//      {/* cards */}
//        <div className='grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-8 '>
//         {cards.map((item)=>(
//           <div 
//           className='bg-white p-4 text-center shadow hover:shadow-lg transition'
//           key={item.id}>
//             <img 
//             className=' '
//             src={item.image}
//             />
//             {/* name  */}
//             <h2 className='text-sm font-semibold text-gray-700'>{item.name}</h2>
//             {/* price  */}
//             <h1>${item.price}</h1>
//             <div className='mt-2'>⭐⭐⭐⭐⭐</div>
//             <div className='flex justify-center'>
//             <button className=" text-center mt-4 flex items-center gap-2 
//                bg-blue-600 hover:bg-blue-700 
//                text-white px-4 py-2 rounded-lg font-medium shadow-md transition">
//              Add to Cart
//             <FaShoppingCart className="text-yellow-300 text-lg"/>
//            </button>
//              </div>
//           </div>
//         ))}
//        </div>
//     </div>
//   )
// }
// export default Category   


import React from 'react'
import { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import img1 from "../assets/cmen2.jpg"
import img2 from "../assets/T-shirt.jpg"
import img3 from "../assets/lamp.jpg"
import img4 from "../assets/shoes.jpg"
import img5 from "../assets/Aaa.jpg"
import img6 from "../assets/Watch.jpg"
import img7 from "../assets/top.jpg"
import img8 from "../assets/creme.jpg"
import { FaShoppingCart } from 'react-icons/fa'


function Category() {

const {addToCart} = useContext(CartContext);

 const cards = [
  {id:1, image:img1, name:"Product Name Goes Here", price:"123.00"},
  {id:2, image:img2, name:"Product Name Goes Here", price:"124.00"},
  {id:3, image:img3, name:"Product Name Goes Here", price:"125.00"},
  {id:4, image:img4, name:"Product Name Goes Here", price:"126.00"},
  {id:5, image:img5, name:"Product Name Goes Here", price:"127.00"},
  {id:6, image:img6, name:"Product Name Goes Here", price:"128.00"},
  {id:7, image:img7, name:"Product Name Goes Here", price:"129.00"},
  {id:8, image:img8, name:"Product Name Goes Here", price:"130.00"}
    ] 
  return (
    <div className='bg-gray-200 py-10 px-6'>
      {/* headings  */}
      <h2 className='text-gray-500 text-4xl PX-4 font-semibold mb-6'>FEATURED PRODUCTS</h2>
      {/* cards  */}
      <div className='grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-8'>
      {cards.map((item)=>(
        <div 
        key={item.id}
        className='p-4 bg-white shadow-lg'>
          <img src={item.image} />
          {/* name  */}
          <h1>{item.name}</h1>
          {/* price  */}
          <h4>Rs {item.price}</h4>

              <div className='mt-2'>⭐⭐⭐⭐⭐</div>
             <div className='flex justify-center'>
             <button 
             onClick={()=>addToCart(item)}
             className=" text-center mt-4 flex items-center gap-2 
                bg-blue-600 hover:bg-blue-700 
                text-white px-4 py-2 rounded-lg font-medium shadow-md transition">
              Add to Cart
             <FaShoppingCart className="text-yellow-300 text-lg"/>
            </button>
             </div>
        </div>
      ))}
      </div>
    </div>
  )
}

export default Category


