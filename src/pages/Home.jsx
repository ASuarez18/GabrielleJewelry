import React from "react";
import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/Hero";
import NewsDisplay from "../components/sections/NewsDisplay";
import CategoryDisplay from "../components/sections/CategoryDisplay"
import CatalogDisplay from "../components/sections/CatalogDisplay"

const Home = () => {
  return (
    <>
      <Navbar />
      <div className="flex flex-col gap-2">
        <div className="flex flex-col sm:flex-row gap-2 sm:h-[55vh]">
          <Hero />
          <NewsDisplay />
        </div>
        <CategoryDisplay />
        <CatalogDisplay />
      </div>
    </>
  );
};

export default Home;
