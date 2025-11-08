import { useState } from "react";
import { CiSearch } from "react-icons/ci";
// import { IoMdSearch } from "react-icons/io";
import { IoArrowForward } from "react-icons/io5";
import { HiArrowRight } from "react-icons/hi2";

import { IoSend } from "react-icons/io5";
import { BsSendFill } from "react-icons/bs";


const Searchbar = () => {
  const [value, setValue] = useState("");
  return (
    // TODO Fix size in mobile devices
    <div
      className={`relative border-2 border-[#232323] text-2xl px-2 py-1 rounded flex flex-row items-center w-[45vw] sm:w-[23vw]`}
    >
      {/* {!value && (
        <CiSearch
          className="text-[#232323] absolute left-3 pointer-events-none"
          size={32}
          strokeWidth={0.7}
        />
      )} */}
      <CiSearch
        className={`text-[#232323] absolute left-2 pointer-events-none ${value ? "hidden" : "inline-block"} transition-all`}
        size={32}
        strokeWidth={0.7}
      />
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Buscar Producto"
        className={`focus:outline-0 text-xl sm:text-xl w-full ${
          !value ? "pl-4 text-center" : "pl-2 text-left"
        } transition-all`}
      />
      <button className={`${value ? "inline-block" : "hidden" } group border-l-2 hover:cursor-pointer focus:outline-0`}>
          <IoArrowForward className="text-[#232323] ml-0.5 hover:scale-110 group-focus:scale-110 transition-all duration-300 ease-in-out" size={28} />
      </button>
    </div>
  );
};

export default Searchbar;
