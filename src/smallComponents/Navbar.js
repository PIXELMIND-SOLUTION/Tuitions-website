// src/components/Navbar.js
import React from "react";
import { Globe, Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Navbar = ({ scrolled, menuOpen, setMenuOpen }) => {
  const navigate = useNavigate();

  const handleNav = (path) => {
    navigate(path);
    if (menuOpen) setMenuOpen(false); // auto-close mobile menu
  };

  return (
    <nav
      className={`fixed w-full z-[100] transition-all duration-500 ${
        scrolled
          ? "bg-white/70 backdrop-blur-xl shadow-lg border-b border-white/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <div
          className="flex items-center space-x-3 cursor-pointer"
          onClick={() => handleNav("/")}
        >
          <div className="w-11 h-11 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-md">
            <Globe className="w-6 h-6 text-white" />
          </div>
          <span className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Tuituons
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-10 text-gray-700 font-medium">
          <button
            onClick={() => handleNav("/allsubjects")}
            className="relative group hover:text-blue-600 transition"
          >
            Programs
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-blue-600 to-indigo-600 group-hover:w-full transition-all duration-300"></span>
          </button>

          <button
            onClick={() => handleNav("/tutors")}
            className="relative group hover:text-blue-600 transition"
          >
            Tutors
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-blue-600 to-indigo-600 group-hover:w-full transition-all duration-300"></span>
          </button>

          <button
            onClick={() => handleNav("/about")}
            className="relative group hover:text-blue-600 transition"
          >
            About
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-blue-600 to-indigo-600 group-hover:w-full transition-all duration-300"></span>
          </button>

          <button
            onClick={() => handleNav("/contact")}
            className="relative group hover:text-blue-600 transition"
          >
            Contact
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-blue-600 to-indigo-600 group-hover:w-full transition-all duration-300"></span>
          </button>

          {/* CTA Button */}
          <button
            onClick={() => handleNav("/get-started")}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2.5 rounded-full shadow-md hover:shadow-lg hover:scale-[1.03] transition-all"
          >
            Get Started
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? (
            <X className="w-7 h-7 text-gray-700" />
          ) : (
            <Menu className="w-7 h-7 text-gray-700" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 bg-white/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center space-y-10 text-3xl font-semibold animate-fadeIn">

          <button
            onClick={() => handleNav("/allsubjects")}
            className="hover:text-blue-600 transition-all duration-300"
          >
            Programs
          </button>

          <button
            onClick={() => handleNav("/tutors")}
            className="hover:text-blue-600 transition-all duration-300"
          >
            Tutors
          </button>

          <button
            onClick={() => handleNav("/about")}
            className="hover:text-blue-600 transition-all duration-300"
          >
            About
          </button>

          <button
            onClick={() => handleNav("/contact")}
            className="hover:text-blue-600 transition-all duration-300"
          >
            Contact
          </button>

          <button
            onClick={() => handleNav("/get-started")}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-10 py-4 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all"
          >
            Get Started
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
