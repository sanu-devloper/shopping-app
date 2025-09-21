import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

const categories = [
  { id: 1, name: "Dining", image: "https://picsum.photos/300/200?1" },
  { id: 2, name: "Living", image: "https://picsum.photos/300/200?2" },
  { id: 3, name: "Bedroom", image: "https://picsum.photos/300/200?3" },
];

export default function CategoryGrid() {
  return (
    <section className="py-12">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-semibold text-center">Browse The Range</h2>
        <p className="text-gray-600 text-center mt-2">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {categories.map((cat) => (
            <Link key={cat.id} to="/shop" className="text-center group relative overflow-hidden rounded-lg shadow-md">
              <img
                src={cat.image}
                alt={cat.name}
                className="rounded-lg shadow-md w-full"
              />
              <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="text-white text-lg font-medium">
                  View More <FaArrowRight className="inline-block ml-1" />
                </div>
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-900 group-hover:text-yellow-700 transition-colors">
                {cat.name}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}