import React, { useEffect, useRef } from "react";

import logo1 from "../assets/slide1.jpg";
import logo2 from "../assets/slide2.jpg";
import logo3 from "../assets/slide3.jpg";
import logo4 from "../assets/slide4.jpg";
import logo5 from "../assets/slide5.jpg";
import logo6 from "../assets/slide6.jpg";
import logo7 from "../assets/slide7.jpg";
import logo8 from "../assets/slide8.jpg";

function Logo() {

  const trackRef = useRef(null);

  const logos = [
    logo1, logo2, logo3, logo4,
    logo5, logo6, logo7, logo8,
  ];

  // ✅ Auto Slide
  useEffect(() => {

    const track = trackRef.current;
    let animationFrame;

    const slide = () => {

      if (!track) return;

      track.scrollLeft += 0.5;

      if (track.scrollLeft >= track.scrollWidth / 2) {
        track.scrollLeft = 0;
      }

      animationFrame = requestAnimationFrame(slide);
    };

    animationFrame = requestAnimationFrame(slide);

    return () => cancelAnimationFrame(animationFrame);

  }, []);

  return (
    <div className="bg-gray-200 py-20 flex justify-center">

      {/* MAIN STRIP */}
      <div
        ref={trackRef}
        className="w-[95%] overflow-hidden"
      >

        {/* SLIDER ROW */}
        <div className="flex gap-16 w-max">

          {[...logos, ...logos].map((logo, index) => (
            <div
              key={index}
              className="bg-white w-[260px] h-[170px] 
              flex justify-center items-center 
              rounded-md shadow-sm shrink-0"
            >
              <img
                src={logo}
                alt="logo"
                className="h-[180px] object-contain"
              />
            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default Logo;