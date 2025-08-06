import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FiSearch, FiShoppingBag, FiUser } from 'react-icons/fi';

const Header = () => {
  const [showDropdown, setShowDropdown] = useState(false);

  const gradientHover =
    'hover:bg-gradient-to-r hover:from-blue-400 hover:to-blue-600 hover:text-white';

  return (
    <header className="flex items-center justify-between px-6 py-4 shadow font-poppins bg-white">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <img
          src="./images/logo.png"
          alt="logo"
          className="w-10 h-10 object-contain rounded-full"
        />
        <h1 className="text-xl font-semibold text-[#00B4D8] transition-all duration-300 hover:scale-105">
          EarthBubs
        </h1>
      </div>

      {/* Nav Links */}
      <nav className="flex items-center gap-6 relative">
        <NavLink
          to="/"
          className={`text-black font-medium transition-all duration-300 no-underline px-2 py-1 rounded ${gradientHover}`}
        >
          Home
        </NavLink>

        {/* Products with Dropdown */}
        <div
          className="relative group"
          onMouseEnter={() => setShowDropdown(true)}
          onMouseLeave={() => setShowDropdown(false)}
        >
          <button
            className={`text-black font-medium transition duration-300 no-underline px-2 py-1 rounded ${gradientHover}`}
          >
            Products
          </button>

          {/* Dropdown with animation */}
          <div
            className={`absolute top-8 left-0 bg-[#B0E4F4] shadow-md rounded-md w-40 z-10 transform transition-all duration-300 origin-top ${
              showDropdown
                ? 'scale-100 opacity-100'
                : 'scale-95 opacity-0 pointer-events-none'
            }`}
          >
            <NavLink
              to="/pampers"
              className={`block px-4 py-2 rounded ${gradientHover} transition-all duration-300 no-underline`}
            >
              Pampers
            </NavLink>
            <NavLink
              to="/girls"
              className={`block px-4 py-2 rounded ${gradientHover} transition-all duration-300 no-underline`}
            >
              Girls-Fashion
            </NavLink>
             <NavLink
              to="/boys"
              className={`block px-4 py-2 rounded ${gradientHover} transition-all duration-300 no-underline`}
            >
              Boys-Fashion
            </NavLink>
              <NavLink
              to="/soap"
              className={`block px-4 py-2 rounded ${gradientHover} transition-all duration-300 no-underline`}
            >
              Baby Soaps
            </NavLink>
             <NavLink
              to="/stroll"
              className={`block px-4 py-2 rounded ${gradientHover} transition-all duration-300 no-underline`}
            >
              Strollers
            </NavLink>
              <NavLink
              to="/bottle"
              className={`block px-4 py-2 rounded ${gradientHover} transition-all duration-300 no-underline`}
            >
              Bottles
            </NavLink>
            
          </div>
        </div>

        <NavLink
          to="/offers"
          className={`text-black font-medium transition duration-300 no-underline px-2 py-1 rounded ${gradientHover}`}
        >
          Offers
        </NavLink>
        <NavLink
          to="/about"
          className={`text-black font-medium transition duration-300 no-underline px-2 py-1 rounded ${gradientHover}`}
        >
          About
        </NavLink>
        <NavLink
          to="/contact"
          className={`text-black font-medium transition duration-300 no-underline px-2 py-1 rounded ${gradientHover}`}
        >
          Contacts
        </NavLink>
      </nav>

      {/* Search + Icons */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search..."
            className="border-2 border-[#00B4D8] rounded-lg px-4 py-2 outline-none placeholder-gray-500 font-medium transition duration-300 focus:ring-2 focus:ring-[#00B4D8]"
          />
          <FiSearch className="absolute right-3 top-3 text-gray-600 hover:text-[#00B4D8] transition duration-300" />
        </div>
      <NavLink
          to="/cart"
          className={`text-black font-medium transition duration-300 no-underline px-2 py-1 rounded ${gradientHover}`}
        > <FiShoppingBag className="text-xl text-[#00B4D8] hover:scale-110 transition duration-300 cursor-pointer" /></NavLink> 
      <NavLink
          to="/login"
          className={`text-black font-medium transition duration-300 no-underline px-2 py-1 rounded ${gradientHover}`}
        > <FiUser className="text-xl text-[#00B4D8] hover:scale-110 transition duration-300 cursor-pointer" /> </NavLink> 
      </div>
    </header>
  );
};

export default Header;
