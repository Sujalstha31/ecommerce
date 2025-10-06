"use client";
import { useState, useEffect } from "react";
import Header from "../components/navBar";
import { slideSlowItem } from "../aileLaiApi/list";
import { Button } from "../components/button";
import Image from "next/image"; //  for optimized images

export default function HomePage() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Automatically change slide every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === slideSlowItem.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000);

    return () => clearInterval(interval);
    // FIX: remove slideSlowItem.length — it's a static value, not a dependency
  }, []);

  const item = slideSlowItem[currentIndex];

  return (
    <div className="min-h-screen bg-[#EEEEEE] transition-all duration-700 ease-in-out">
      <Header />

      <div className="max-w-7xl mx-auto px-6 pt-28">
        {/* SLIDE CONTENT */}
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8 transition-all duration-700 ease-in-out">
          {/* LEFT SIDE (TEXT) */}
          <div className="flex-1 flex flex-col space-y-6 text-center md:text-left">
            <h1 className="text-lg md:text-xl text-green-900">{item.type}</h1>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-700">
              {item.name}
            </h2>
            <p className="text-gray-500 text-sm md:text-base">
              {item.description}
            </p>

            <div className="flex justify-center md:justify-start space-x-3">
              <Button
                text="BUY NOW"
                type="primary"
                onClick={() => alert(`Buying now! ${item.id}`)}
              />
              <Button text="DETAILS" type="secondary" />
            </div>
          </div>

          {/* RIGHT SIDE (IMAGE) */}
          <div className="relative w-full max-w-[300px] md:max-w-[400px] h-[300px] md:h-[500px]">
            <Image
              src={item.url}
              alt={item.name}
              fill
              priority
              className="object-contain transition-transform duration-700 ease-in-out"
            />
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-8 space-x-3 pt-10">
          {slideSlowItem.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-3 w-2 rounded-full transition-all duration-500 ease-in-out ${
                index === currentIndex
                  ? "bg-[#8CA28D] h-2 w-8"
                  : "bg-gray-300 w-3"
              }`}
            ></button>
          ))}
        </div>
      </div>

      {/* Added proper spacing above this div */}
      <div className="bg-[#8ca28d] w-full mt-16">
        <div className="max-w-7xl mx-auto px-6 py-28 text-white font-semibold text-lg">
          High Quality
        </div>
      </div>
    </div>
  );
}
