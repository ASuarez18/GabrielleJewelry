import { useState } from "react";
import { CiFilter } from "react-icons/ci";
import { FaPlus, FaMinus } from "react-icons/fa";

import { categories, genders } from "../../assets/data/data";

const Filter = () => {
  const [filterOpen, setFilterOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);

  return (
    <>
      <div className="mr-4 sm:mr-10">
        <button
          onClick={() => setFilterOpen(!filterOpen)}
          className="group border-2 border-[#232323] text-2xl px-2 py-1 rounded flex flex-row items-center gap-1 hover:scale-105 hover:cursor-pointer focus:text-white focus:bg-[#232323] focus:rounded-b-none transition-all duration-300 ease-in-out"
        >
          <CiFilter
            className="text-[#232323] group-focus:text-white"
            size={32}
            strokeWidth={0.4}
          />{" "}
          <span className="hidden sm:inline-block font-normal">Filter</span>
        </button>
      </div>
      {filterOpen && (
        <div className="absolute md:w-100  bg-white top-12 right-4 sm:top-14 sm:right-10 rounded-lg rounded-tr-none border-2 border-[#232323] flex flex-col">
          {/* Categories */}
          <div className={`w-full border-b-2 py-2 px-3`}>
            <div
              onClick={() => setCategoryOpen(!categoryOpen)}
              className={`w-full flex flex-row justify-between items-center ${categoryOpen ? "border-b border-[#232323] pb-2 mb-2" : ""}`}
            >
              <h3 className="zen-old-mincho-semibold text-2xl">Categorias</h3>
              {!categoryOpen ? (
                <FaPlus size={26} className="" />
              ) : (
                <FaMinus size={26} className="" />
              )}
            </div>
            {categoryOpen && (
              <div className="w-full">
                {categories.map((category, index) => (
                  <div key={index}><input type="checkbox" name={category.name} id={category.name} /><label htmlFor={category.name}>{category.name}</label></div>
                ))}
              </div>
            )}
          </div>
          {/* Genders */}
          <div></div>
          <button></button>
        </div>
      )}
    </>
  );
};

export default Filter;
