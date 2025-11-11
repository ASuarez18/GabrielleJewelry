import { useState, useEffect } from "react";
import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/Hero";
import NewsDisplay from "../components/sections/NewsDisplay";
import CategoryDisplay from "../components/sections/CategoryDisplay";
import CatalogDisplay from "../components/sections/CatalogDisplay";
import GenderDisplay from "../components/sections/GenderDisplay";
import ProductCardOpen from "../components/products/ProductCardOpen";



const Home = () => {
  const [productSelected, setProductSelected] = useState(null);

  // Block and unmblock scroll
  useEffect(() => {
    if (productSelected) {
      // Scroll block
      document.body.style.overflow = 'hidden';
    } else {
      // Scroll Unlock
      document.body.style.overflow = 'auto';
    }
    // Clean effect
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [productSelected]); 

  const SelectProduct = (product) => {
    setProductSelected(product);
  }
  
  return (
    <>
    {productSelected && <ProductCardOpen product={productSelected} onClose={() => setProductSelected(null)}/>}
      <Navbar />
      <main className="flex flex-col gap-2 mb-8 mt-[8vh]">
        <div className="flex flex-col md:flex-row gap-2 md:h-[55vh]">
          <Hero selectProduct={SelectProduct}/>
          <NewsDisplay selectProduct={SelectProduct}/>
        </div>
        <div className="flex flex-col lg:flex-row gap-2">
          <CategoryDisplay />
          <GenderDisplay />
        </div>
        <CatalogDisplay selectProduct={SelectProduct}/>
      </main>
    </>
  );
};

export default Home;
