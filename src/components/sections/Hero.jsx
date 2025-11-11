import { useState, useEffect } from "react";
import { products } from "../../assets/data/data";

const Hero = ({ selectProduct }) => {
  const [highlight, setHighlight] = useState(null);

  /**
   * @function getDailyHighlight
   * Gets a daily highlight to show in the hero element
   * TODO: Currently shows a unique highlight to every user, given that uses local storage.
   * TODO - It needs to be global for all users, but given that theres no backend currently is not psoible.
   * @returns {void} - Sets highligh
   */
  const getDailyHighlight = () => {
    // Gets today date
    const today = new Date().toISOString().split("T")[0];
    // Obtains data form local storage
    const savedData = localStorage.getItem("dailyHighlight");
    const savedHighlight = savedData ? JSON.parse(savedData) : null;
    // If highlight exist, use it and exits
    if (savedHighlight && savedHighlight.date === today) {
      setHighlight(savedHighlight.product);
      return;
    }
    // If no products, exits
    if (!products || products.length === 0) {
      return;
    }
    // Obtains previous (day) index for avoiding repetition
    const previousIndex = savedHighlight?.index;
    // Generates new Index
    let newIndex;
    if (products.length === 1) {
      newIndex = 0;
    } else {
      do {
        newIndex = Math.floor(Math.random() * products.length);
      } while (newIndex === previousIndex);
    }
    const newProduct = products[newIndex];
    // Saves daily highlight
    localStorage.setItem(
      "dailyHighlight",
      JSON.stringify({
        date: today,
        product: newProduct,
        index: newIndex,
      })
    );
    setHighlight(newProduct);
  };

  useEffect(() => {
    getDailyHighlight();
  }, []);

  // Loading placeholder
  if (!highlight) {
    return (
      <div className="w-full md:w-[62vw] h-[215px] md:h-[55vh] relative bg-gray-200 animate-pulse">
        <div className="w-full h-full bg-black/70 absolute inset-0 flex flex-col justify-center items-center">
          <h2 className="text-white text-3xl md:text-7xl font-bold text-center">
            Cargando...
          </h2>
        </div>
      </div>
    );
  }

  return (
    <div onClick={() => selectProduct(highlight)} className="group w-full md:w-[62vw] h-[215px] md:h-[55vh] relative hover:cursor-pointer">
      <img
        src={highlight.imgs[0]}
        alt={`Destacado del dia - ${highlight.name}`}
        className="w-full h-full object-cover"
      />
      <div className="w-full h-full bg-black/70 absolute inset-0 flex flex-col justify-center items-center group-hover:bg-black/45 transition-colors duration-300 ease-in-out">
        <h2 className="zen-old-mincho-semibold text-white text-5xl sm:text-6xl group-hover:text-8xl md:text-7xl font-bold text-center transition-all duration-200 ease-in-out">
          {highlight.name}
        </h2>
        <h4 className="ibm-plex-serif-regular text-white text-xl sm:text-3xl  group-hover:text-3xl -mt md:mt-1 mx-2 font-medium text-center leading-4 transition-all duration-200 ease-in-out">
          {highlight.description}
        </h4>
      </div>
    </div>
  );
};

export default Hero;