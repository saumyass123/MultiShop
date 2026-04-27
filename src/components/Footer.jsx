import React from "react";
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
} from "react-icons/fa";

function Footer() {

  const quickLinks = [
    "Home",
    "Our Shop",
    "Shop Detail",
    "Shopping Cart",
    "Checkout",
    "Contact Us",
  ];

  const accountLinks = [
    "Home",
    "Our Shop",
    "Shop Detail",
    "Shopping Cart",
    "Checkout",
    "Contact Us",
  ];

  return (
    <footer className="bg-gray-900 text-gray-300 pt-12">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        {/* Get In Touch */}
        <div>
          <h2 className="text-white text-xl font-semibold mb-4">
            Get In Touch
          </h2>

          <p className="mb-4 text-sm">
            No dolore ipsum accusam no lorem. Invidunt sed clita kasd.
          </p>

          <p className="flex gap-2 mb-2">
            <FaMapMarkerAlt /> 123 Street, New York, USA
          </p>

          <p className="flex gap-2 mb-2">
            <FaEnvelope /> info@example.com
          </p>

          <p className="flex gap-2">
            <FaPhoneAlt /> +012 345 67890
          </p>
        </div>

        {/* Quick Shop */}
        <div>
          <h2 className="text-white text-xl font-semibold mb-4">
            Quick Shop
          </h2>

          <ul className="space-y-2">
            {quickLinks.map((item, index) => (
              <li key={index} className="hover:text-white cursor-pointer">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* My Account */}
        <div>
          <h2 className="text-white text-xl font-semibold mb-4">
            My Account
          </h2>

          <ul className="space-y-2">
            {accountLinks.map((item, index) => (
              <li key={index} className="hover:text-white cursor-pointer">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h2 className="text-white text-xl font-semibold mb-4">
            Newsletter
          </h2>

          <p className="text-sm mb-4">
            Duo stet tempor ipsum sit amet magna ipsum tempor est
          </p>

          <input
            type="email"
            placeholder="Your Email Address"
            className="w-full p-3 mb-4 rounded text-black"
          />

          <button className="bg-blue-600 w-full py-2 rounded text-white">
            Subscribe
          </button>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 mt-10 py-4 text-center text-sm">
        © Domain. All Rights Reserved. Designed by HTML Codex
      </div>

    </footer>
  );
}

export default Footer;

// import React from 'react'
// import { FaEnvelope, FaMapMarkedAlt, FaPhoneAlt } from 'react-icons/fa'

// function Footer() {

// const Shops = [
//   "Home",
//   "Our Shop",
//   "Shop Detail",
//   "Shopping Cart",
//   "Checkout",
//   "Contact Us"
// ]

//   return (
//     <div className='bg-gray-700 text-gray-300 pt-10'>
//       <div className='max-w-7xl mx-auto px-4 py-5 flex justify-between'>
//        {/* Get in Touch  */}
//        <div className=''>
//         <h1 className='text-lg font-semibold'>GET IN TOUCH</h1>

//         <p className='font-sm mt-4'>No Dolore accusam no lorem. Invidunt sed clita <br/>
//           kased clita et et sed dolor. Rebum tempor no vero est <br/>
//           mangna amet no</p>
        
//         <div className='flex gap-3 text-sm font-semibold mt-4'><FaMapMarkedAlt className='text-yellow-600' />123 Street, New york, USA</div>
//           <div className='flex gap-3 text-sm font-semibold mt-1'><FaEnvelope className='text-yellow-600' />info@example.com</div>
//            <div className='flex gap-3 text-sm font-semibold mt-1'><FaPhoneAlt className='text-yellow-600' />+01234567890</div>
//        </div>

//        {/* Ouick Shop  */}
//        <div>
//        <h2> QUICK SHOP</h2>
//        <ul>{Shops.map((item,index)=>(
//         <li key={index}>{item}</li>
//        ))}</ul>
//        </div>

//        {/* my account  */}
//        <div>
//         <h2>MY ACCOUNT</h2>
//         <ul>{Shops.map((item,index)=>(
//         <li key={index}>{item}</li>
//        ))}</ul>
//        </div>

//        {/* NewsLetter  */}
//        <div>
//         <h2>NEWSLETTER</h2>
//         <p>j</p>
//        </div>
    
//       </div>
//     </div>
//   )
// }

// export default Footer
