import { useState, useEffect } from "react";
import { products } from "../../assets/data/data";

const NewsDisplay = () => {
  const [newProducts, setNewProducts] = useState(null);
  const titles = ["Lo más reciente", "Nuevo lanzamiento"];

  /**
   * @function getNewProducts
   * Obtains the two last products contain in products Array for them to be displayed
   * @returns {void} - Sets the two last products in object array newProducts
   */
  const getNewProducts = () => {
    const lastProducts = [];
    lastProducts.push(products[products.length - 1]);
    lastProducts.push(products[products.length - 2]);
    setNewProducts(lastProducts);
  };

  useEffect(() => {
    getNewProducts();
  }, []);

  return (
    <div className="flex flex-row sm:flex-col gap-2 w-full sm:w-[38vw] h-[100px] sm:h-full">
      {newProducts && newProducts.map((product, index) => (
        <div key={index} className="group relative w-[50%] sm:w-full h-full sm:h-[calc(50% - 4px)] sm:min-h-0 hover:cursor-pointer">
          <img
            src={product.imgs[0]}
            alt={`Novedad ${index}`}
            className="w-full h-full object-cover"
          />
          <div className="w-full h-full bg-black/70 absolute inset-0 flex flex-col justify-center items-center group-hover:bg-black/45 transition-colors duration-300 ease-in-out">
            <h2 className="text-white text-lg group-hover:text-5xl sm:text-4xl font-bold text-center transition-all duration-200 ease-in-out">
              {titles[index]}
            </h2>
            <h4 className="text-white sm:text-3xl group-hover:text-4xl -mt-1.5 sm:mt-1 mx-2 font-medium text-center leading-4 transition-all duration-200 ease-in-out">
              {product.name}
            </h4>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NewsDisplay;
