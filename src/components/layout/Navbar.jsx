import React from "react";
import logo from "../../assets/images/logo.svg";
import Searchbar from "./Searchbar";
import Filter from '../products/Filter'

const Navbar = () => {
  return (
    <>
      <nav className="w-full bg-white h-[8vh] shadow-lg flex flex-row justify-between items-center fixed top-0 z-10">
        <img src={logo} alt="Gabrielle Silver Logo"  className="h-full ml-2 sm:ml-5 "/>
        <Searchbar />
        <Filter/>
      </nav>
    </>
  );
};

export default Navbar;
