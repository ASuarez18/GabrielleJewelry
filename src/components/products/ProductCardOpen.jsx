import React from "react";
import ImageCarousel from "./ImageCarousel";

const ProductCardOpen = ({ product, onClose }) => {
  const categories = ["Pulseras", "Gargantillas", "Dijes", "Accesorios"];
  const genders = ["Hombre", "Mujer"];


  return (
    <div className="fixed top-0 z-50 w-full h-full bg-black/75 flex justify-center items-center">
      <div className="w-[88vw] lg:w-[60vw] xl:w-[40vw] h-[70vh] sm:h-[75%] lg:h-[80vh] max-h-[700px] bg-white flex flex-col relative">
        {/* Botón de Cierre (X) */}
        <button
          // 3. Aplica el evento onClick
          onClick={onClose}
          className="
            absolute top-0 right-3 z-50 
            text-gray-900 text-5xl font-semibold 
            hover:text-white hover:cursor-pointer hover:scale-130 transition-all  duration-300 ease-in-out
            p-1"
        >
          &times; {/* Entidad HTML para una 'X' grande y estilizada */}
        </button>
        <ImageCarousel imgs={product.imgs} />

        <div className="w-full px-4">
          {/* Title & SKU */}
          <div className="flex justify-between items-start mb-0.5">
            <h2 className="ibm-plex-serif-medium text-4xl text-gray-800">
              {product.name}
            </h2>
            <p className="ibm-plex-serif-regular text-sm text-gray-500 mt-1.5">
              {product.sku}
            </p>
          </div>
          {/* Category & Gender */}
          <p className="ibm-plex-serif-italic text-lg text-gray-600 mb-1">
            <span className="mr-1">{categories[product.category]}</span> —{" "}
            <span className="ml-1">{genders[product.gender]}</span>
          </p>

          {/* Descripción */}
          <p className="ibm-plex-serif-light text-base text-gray-700 mb-3">
            {product.description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductCardOpen;
