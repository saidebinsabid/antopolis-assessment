import React, { useState, useEffect } from "react";
import food1 from "/food1_1.png";

import food3 from "/food3_3.png";
import food4 from "/food4_4.png";

const images = [
  { src: food1, bg: "bg-[#880808]" },
  { src: food3, bg: "bg-[#953553]" },
  { src: food4, bg: "bg-[#006666]" },
];

const Hero = ({ setBgClass }) => {
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    setBgClass(images[selected].bg);
  }, [selected, setBgClass]);

  return (
    <div className="p-4 md:p-10 transition-all duration-500">
      {/* Desktop layout */}
      <div className="hidden md:flex flex-row items-center justify-between gap-6">
        {/* Left side */}
        <div className="w-1/2">
          <h1 className="text-3xl font-bold mb-4 text-white">BREAKFAST</h1>
          <p className="text-white mb-6">
            Breakfast, often referred to as the ‘most important meal of the
            day’, provides essential nutrients to kick start our day. It
            includes a variety of foods, like fruits, cereals, dairy products,
            and proteins, that contribute to a balanced diet.
          </p>
          <div className="flex flex-wrap gap-4">
            {images.map((img, index) => (
              <img
                key={index}
                src={img.src}
                alt={`food${index + 1}`}
                onClick={() => setSelected(index)}
                className={`w-20 h-20 object-cover cursor-pointer border-b-2 transition-transform duration-300 ${
                  selected === index ? "border-white" : "border-transparent"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right side */}
        <div className="w-1/2 flex justify-center">
          <img
            src={images[selected].src}
            alt="Selected Food"
            className="w-96 h-96 object-cover rounded-full transition-all duration-500"
          />
        </div>
      </div>

      {/* Mobile layout */}
      <div className="md:hidden flex flex-col items-center text-center">
        <div className="mb-4">
          <h1 className="text-2xl font-bold text-white">BREAKFAST</h1>
          <p className="text-white mt-2 text-sm">
            Breakfast, often referred to as the ‘most important meal of the
            day’, provides essential nutrients to kick start our day. It
            includes a variety of foods, like fruits, cereals, dairy products,
            and proteins, that contribute to a balanced diet.
          </p>
        </div>

        <img
          src={images[selected].src}
          alt="Selected Food"
          className="w-72 h-72 object-cover rounded-xl mb-4"
        />

        <div className="flex flex-wrap justify-center gap-4 mx-auto">
          {images.map((img, index) => (
            <img
              key={index}
              src={img.src}
              alt={`food${index + 1}`}
              onClick={() => setSelected(index)}
              className={`w-16 h-16 object-cover cursor-pointer border-b-2 transition-transform duration-300 ${
                selected === index ? "border-white" : "border-transparent"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;
