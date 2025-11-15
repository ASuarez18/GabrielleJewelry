import React from "react";
import ImageCarousel from "./ImageCarousel";

const ProductCard = ({ product }) => {
  return (
    <div
      style={{ boxShadow: "4px 8px 4px rgba(0, 0, 0, 0.25)" }}
      className=" hover:cursor-pointer hover:scale-110 transition-all duration-300 ease-in-out"
    >
      <div className="bg-black w-full h-[85%]">
        <img
          src={product.imgs[0]}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex justify-center items-center h-[15%] border-t-3">
        <h3 className="ibm-plex-serif-medium text-2xl mb-2">{product.name}</h3>
      </div>
    </div>
  );
};

export default ProductCard;
