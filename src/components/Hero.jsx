import React, { useState, useEffect } from "react";

const images = [
  "https://images.unsplash.com/photo-1516826957135-700dedea698c",
   "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f",
  "https://images.unsplash.com/photo-1490481651871-ab68de25d43d",
];

export default function HeroSection() {
 
const [index, setIndex] = useState(0);

// auto slide 
useEffect(()=>{
  const interval = setInterval(()=>{
    setIndex((prev)=> (prev +1) % images.length);
  },3000);

  return ()=> clearInterval(interval);
}, []);

  return (
    <div className="max-w-7xl mx-auto p-4 grid grid-cols-1 md:grid-cols-3 gap-4">

      {/* LEFT BIG SLIDER */}
      <div className="md:col-span-2 relative h-[400px] overflow-hidden rounded-lg">
        <img
          src={images[index]}
          alt="slider"
          className="w-full h-full object-cover transition-all duration-700"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-white">
          <h1 className="text-4xl font-bold mb-3">
             Fashion
          </h1>

          <p className="mb-4 text-center max-w-md">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>

          <button className="border px-6 py-2 hover:bg-white hover:text-black transition">
            Shop Now
          </button>
        </div>
      </div>

      {/* RIGHT SIDE OFFERS */}
      <div className="flex flex-col gap-4">

        {/* Card 1 */}
        <div className="relative h-[190px] rounded-lg overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-white">
            <p className="text-sm">SAVE 20%</p>
            <h2 className="text-xl font-bold">Special Offer</h2>

            <button className="bg-yellow-400 text-black px-4 py-1 mt-2">
              Shop Now
            </button>
          </div>
        </div>

        {/* Card 2 */}
        <div className="relative h-[190px] rounded-lg overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-white">
            <p className="text-sm">SAVE 20%</p>
            <h2 className="text-xl font-bold">Special Offer</h2>

            <button className="bg-yellow-400 text-black px-4 py-1 mt-2">
              Shop Now
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}