import React from "react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative bg-[#fef7f1]">
      <div className="max-w-6xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Discover Our <br /> New Collection
          </h1>
          <p className="mt-4 text-gray-600">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper.
          </p>
          <Link to="/shop" className="mt-6 bg-yellow-700 text-white px-6 py-3 rounded-md hover:bg-yellow-800 inline-block">
            Click here to Shop now
          </Link>
        </div>
        <div className="flex-1">
          <img
            src="https://picsum.photos/600/400"
            alt="Hero"
            className="rounded-lg shadow-md"
          />
        </div>
      </div>
    </section>
  );
}