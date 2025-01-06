import React, { useContext } from "react";
import { ThemeContext } from "../ThemeContext";
import { FaSun, FaMoon } from "react-icons/fa";
import { motion } from "framer-motion";

const Navbar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  // 🔹 Smooth Scroll Function
  const scrollToSection = (e, id) => {
    e.preventDefault(); // Prevent default anchor behavior
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav
      className={`w-full z-50 shadow-md transition-all duration-300 
        ${theme === "dark" ? "bg-gray-900 text-white" : "bg-white text-gray-900"}`}
      style={{ fontWeight: "bold" }}
    >
      <motion.nav
        initial={{ opacity: 0, y: -20 }} // Starts hidden above
        animate={{ opacity: 1, y: 0 }} // Slides in
        transition={{ duration: 0.8, ease: "easeOut" }} // Smooth transition
        className="py-4 px-8"
      >
        <div className="container mx-auto flex justify-between items-center px-6 py-4">
          {/* 👤 Logo */}
          <a href="#" className="text-xl font-bold flex items-center gap-2">
            👤 Alrasheed Adil
          </a>

          {/* 📱 Navigation Links with Smooth Scrolling */}
          <ul className="hidden md:flex space-x-8">
            <li>
              <a href="#about" onClick={(e) => scrollToSection(e, "#about")} className="hover:text-purple-400">
                About
              </a>
            </li>
            <li>
              <a href="#projects" onClick={(e) => scrollToSection(e, "#projects")} className="hover:text-purple-400">
                Projects
              </a>
            </li>
            <li>
              <a href="#resume" onClick={(e) => scrollToSection(e, "#resume")} className="hover:text-purple-400">
                Resume
              </a>
            </li>
            <li>
              <a href="#contact" onClick={(e) => scrollToSection(e, "#contact")} className="hover:text-purple-400">
                Contact
              </a>
            </li>
          </ul>

          {/* 🌙 Theme Toggle */}
          <button onClick={toggleTheme} className="flex items-center space-x-2">
            {theme === "dark" ? (
              <FaSun className="text-yellow-400 text-xl" />
            ) : (
              <FaMoon className="text-gray-600 text-xl" />
            )}
            <span className="hidden md:inline">Color mode</span>
          </button>
        </div>
      </motion.nav>
    </nav>
  );
};

export default Navbar;
