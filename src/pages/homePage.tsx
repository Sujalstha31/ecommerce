"use client";

import { useState, useEffect } from "react";
import Header from "../components/navBar";

export default function HomePage() {
  const slideSlowItem = [
    {
      type: "Fresh Arrival",
      name: "Proto Chair Out",
      description:
        "A chair that doesn't only give comfort but that gives compliment also",
      url: "https://startersites.io/blocksy/home-decor/wp-content/uploads/2022/04/slide-image-1b.webp",
    },
    {
      type: "Modern Comfort",
      name: "Nordic Chair",
      description:
        "Minimal, comfortable, and elegant — fits perfectly in your modern home.",
      url: "https://startersites.io/blocksy/home-decor/wp-content/uploads/2022/04/slide-image-2.webp",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Automatically change slide every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === slideSlowItem.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [slideSlowItem.length]);

  const item = slideSlowItem[currentIndex];

  return (
    <div className="min-h-screen bg-[#EEEEEE] transition-all duration-700 ease-in-out">
      <Header />

      <div className="max-w-7xl mx-auto px-6 pt-24">
        {/* SLIDE CONTENT */}
        <div className="flex items-start justify-between gap-8 transition-all duration-700 ease-in-out">
          {/* LEFT SIDE (TEXT) */}
          <div className="flex-1 flex flex-col space-y-10">
            <h1 className="text-xl pt-15 text-green-900">{item.type}</h1>
            <h2 className="text-5xl font-bold text-gray-700">{item.name}</h2>
            <p className="text-gray-500">{item.description}</p>
            <div className="flex space-x-4">
              <button className="px-6 py-2 bg-[#8CA28D] hover:bg-[#7B927C] text-white font-semibold transition">
                BUY NOW
              </button>
              <button className="px-6 py-2 bg-white text-black font-semibold hover:bg-[#7B927C] transition">
                DETAILS
              </button>
            </div>
          </div>

          {/* RIGHT SIDE (IMAGE) */}
          <div
            className="w-[400px] h-[500px] bg-cover bg-center rounded-lg shadow-lg transition-all duration-700 ease-in-out"
            style={{
              backgroundImage: `url(${item.url})`,
            }}
          ></div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-8 space-x-3">
          {slideSlowItem.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full ${
                index === currentIndex ? "bg-[#8CA28D]" : "bg-gray-300"
              } transition-all`}
            ></button>
          ))}
        </div>
      </div>
    </div>
  );
}
