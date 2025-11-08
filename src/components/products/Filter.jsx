import { CiFilter } from "react-icons/ci";

const Filter = () => {
  return (
    <div className="mr-4 sm:mr-10">
      <button className="group border-2 border-[#232323] text-2xl px-2 py-1 rounded flex flex-row items-center gap-1 hover:scale-105 hover:cursor-pointer focus:text-white focus:bg-[#232323] transition-all duration-300 ease-in-out">
        <CiFilter
          className="text-[#232323] group-focus:text-white"
          size={32}
          strokeWidth={0.4}
        />{" "}
        <span className="hidden sm:inline-block font-normal">Filter</span>
      </button>
    </div>
  );
};

export default Filter;
