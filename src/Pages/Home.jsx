import React from "react";
import Hero from "../components/Here";
import CategoryGrid from "../components/CategoryGrid";
import ProductGrid from "../components/ProductGrid";
import Inspiration from "../components/Inspiration";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="bg-white">
      <Hero />
      <CategoryGrid />
      <ProductGrid />
      <Inspiration />
      <Footer />
    </div>
  );
}
