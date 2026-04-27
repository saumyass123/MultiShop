import React, { useState } from "react";

// SWIPER
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const ProductDetails = () => {

  const [qty, setQty] = useState(1);

  const images = [
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
    "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf",
    "https://images.unsplash.com/photo-1583743814966-8936f37f4f37"
  ];

  // ✅ Only these use map
  const sizes = ["XS","S","M","L","XL"];
  const colors = ["Black","White","Red","Blue"];

  return (
    <div className="max-w-6xl mx-auto p-6">

      <div className="grid md:grid-cols-2 gap-10">

        {/* ===== LEFT SLIDER ===== */}
        <div className="bg-gray-100 p-6 rounded">

          <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            spaceBetween={20}
            slidesPerView={1}
          >
            {images.map((img,i)=>(
              <SwiperSlide key={i}>
                <img
                  src={img}
                  className="w-full h-[400px] object-contain"
                />
              </SwiperSlide>
            ))}
          </Swiper>

        </div>

        {/* ===== RIGHT SIDE ===== */}
        <div>

          <h2 className="text-3xl font-bold">
            Cotton T-Shirt
          </h2>

          <p className="text-yellow-500 my-2">
            ★★★★☆ (99 Reviews)
          </p>

          <h3 className="text-2xl font-bold mb-4">
            $150
          </h3>

          <p className="text-gray-600 mb-6">
            High quality cotton product for daily wear.
          </p>

          {/* ✅ Sizes (MAP) */}
          <p className="font-semibold mb-2">Sizes:</p>
          <div className="flex gap-4 mb-6">
            {sizes.map((size)=>(
              <label key={size}>
                <input type="radio" name="size" className="mr-1"/>
                {size}
              </label>
            ))}
          </div>

          {/* ✅ Colors (MAP) */}
          <p className="font-semibold mb-2">Colors:</p>
          <div className="flex gap-4 mb-6">
            {colors.map((color)=>(
              <label key={color}>
                <input type="radio" name="color" className="mr-1"/>
                {color}
              </label>
            ))}
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-4">

            <div className="flex border">
              <button
                onClick={()=>qty>1 && setQty(qty-1)}
                className="px-4 bg-yellow-400"
              >
                -
              </button>

              <span className="px-6 flex items-center">
                {qty}
              </span>

              <button
                onClick={()=>setQty(qty+1)}
                className="px-4 bg-yellow-400"
              >
                +
              </button>
            </div>

            <button className="bg-yellow-400 px-6 py-2 font-semibold">
              🛒 Add To Cart
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetails;



