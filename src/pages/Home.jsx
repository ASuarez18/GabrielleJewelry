import React from "react";
import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/Hero";
import NewsDisplay from "../components/sections/NewsDisplay";
import CategoryDisplay from "../components/sections/CategoryDisplay";
import CatalogDisplay from "../components/sections/CatalogDisplay";
import GenderDisplay from "../components/sections/GenderDisplay";

const Home = () => {
  return (
    <>
      <Navbar />
      <div className="flex flex-col gap-2 mb-8">
        <div className="flex flex-col md:flex-row gap-2 md:h-[55vh]">
          <Hero />
          <NewsDisplay />
        </div>
        <div className="flex flex-col lg:flex-row gap-2">
          <CategoryDisplay />
          <GenderDisplay />
        </div>
        <CatalogDisplay />
      </div>
    </>
  );
};

export default Home;
