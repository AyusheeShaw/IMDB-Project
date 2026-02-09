// import React from 'react'
// import logo from "../assets/logo.png";
// import { Link, Links } from 'react-router-dom';
// function NavBar() {
//   return (
//     <div className="flex  items-center space-x-5">
//       <img className="w-[90px]" src={logo} alt="logo" />
//       <Link className="text-white" to="/">Movies</Link>
//       <Link className="text-white" to="/watchlist">WatchList</Link>
//     </div>
//   );
// }


// export default NavBar

//ChatGPT with more designs

import React from "react";
import logo from "../assets/logo.png";
import { Link, useLocation } from "react-router-dom";

function NavBar() {
  const location = useLocation();

  const navLinks = [
    { name: "Movies", path: "/" },
    { name: "WatchList", path: "/watchlist" },
  ];

  return (
    <nav className="w-full bg-gray-900 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">
        {/* Logo */}
        <img className="w-[70px]" src={logo} alt="logo" />

        {/* Links */}
        <div className="flex space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-lg font-medium transition-colors duration-200 
                ${
                  location.pathname === link.path
                    ? "text-yellow-400"
                    : "text-white hover:text-yellow-300"
                }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
