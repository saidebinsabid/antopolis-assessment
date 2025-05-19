import React from "react";

const Navbar = ({ bgClass }) => {
  return (
    <div className={`w-full transition-all duration-500 ${bgClass}`}>
      <div className="w-11/12 mx-auto flex justify-between py-8 items-center">
        <h1 className="text-3xl hidden md:inline text-white">RESTAURANT</h1>
        <label className="input rounded-full w-xl bg-white flex items-center px-3 py-2 gap-2">
          <svg
            className="h-5 w-5 text-gray-400"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input
            type="search"
            required
            placeholder="Search"
            className="outline-none bg-transparent text-black"
          />
        </label>
      </div>
    </div>
  );
};

export default Navbar;
