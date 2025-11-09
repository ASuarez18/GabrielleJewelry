import React from "react";
import { genders } from "../../assets/data/data";

const GenderDisplay = () => {
  return (
    <div className="w-full h-[8vh] border lg:h-[12vh] flex flex-row gap-2">
      {genders.map((gender, index) => (
        <div key={index} className="group relative w-1/2 hover:cursor-pointer">
          <img
            src={gender.img}
            alt={gender.name}
            className="w-full h-full object-cover"
          />
          <div className="w-full h-full bg-black/70 absolute inset-0 flex justify-center items-center group-hover:bg-black/45 transition-colors duration-300 ease-in-out">
            <h2 className="zen-old-mincho-semibold text-white text-3xl group-hover:text-6xl lg:text-5xl font-bold text-center transition-all duration-200 ease-in-out">
              {gender.name}
            </h2>
          </div>
        </div>
      ))}
    </div>
  );
};

export default GenderDisplay;
