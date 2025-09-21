import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

export default function Inspiration() {
  const images = [
    { src: "https://picsum.photos/400/300?4", alt: "Room 1" },
    { src: "https://picsum.photos/400/300?5", alt: "Room 2" },
    { src: "https://picsum.photos/400/300?6", alt: "Room 3" },
  ];

  return (
    <section className="py-12">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-semibold text-center">50+ Beautiful Rooms Inspiration</h2>
        <p className="text-gray-600 text-center mt-2">
          Our designer already made a lot of beautiful prototipe of rooms that inspire you.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {images.map((img, index) => (
            <div key={index} className="relative group overflow-hidden rounded-lg shadow-md">
              <img src={img.src} alt={img.alt} className="w-full h-auto" />
              <Link
                to="/shop"
                className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <div className="text-white text-lg flex items-center gap-2">
                  View More <FaArrowRight />
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}