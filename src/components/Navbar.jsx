import React from "react";
import { Link } from "react-router-dom";
import { FaUser, FaSearch, FaHeart, FaShoppingCart } from "react-icons/fa";

// Reusable NavLink using react-router-dom Link
const NavLink = ({ children, to }) => (
  <Link
    to={to}
    className="text-gray-900 font-medium text-sm hover:text-purple-600 transition-colors"
  >
    {children}
  </Link>
);

export default function Navbar() {
  return (
    <header className="w-full bg-white border-b border-gray-100">
      <div className="max-w-6xl mx-auto h-16 flex items-center px-4 sm:px-6 lg:px-8">
        {/* Left: Logo */}
        <div className="flex items-center mr-6 min-w-[160px]">
          <div className="flex items-center gap-3">
            {/* Logo mark (SVG) */}
            <div className="w-7 h-7 flex items-center justify-center">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M3 12L12 3L21 12"
                  stroke="#c59d5f"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M3 21L12 12L21 21"
                  stroke="#c59d5f"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Brand text */}
            <span className="text-gray-900 font-extrabold text-lg select-none">
              Furniro
            </span>
          </div>
        </div>

        {/* Center: nav links */}
        <nav className="flex-1 flex justify-center">
          <div className="hidden sm:flex gap-8">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/shop">Shop</NavLink>
            <NavLink to="/Shop">About</NavLink>
            <NavLink to="/Shop">Contact</NavLink>
          </div>
        </nav>

        {/* Right: icons */}
        <div className="flex items-center gap-3 min-w-[140px] justify-end">
          <button
            aria-label="Account"
            className="p-2 rounded-md text-gray-800 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-300"
          >
            <FaUser className="w-4 h-4" />
          </button>

          <button
            aria-label="Search"
            className="p-2 rounded-md text-gray-800 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-300"
          >
            <FaSearch className="w-4 h-4" />
          </button>

          <button
            aria-label="Wishlist"
            className="p-2 rounded-md text-gray-800 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-300"
          >
            <FaHeart className="w-4 h-4" />
          </button>

          <button
            aria-label="Cart"
            className="p-2 rounded-md text-gray-800 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-300"
          >
            <FaShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
