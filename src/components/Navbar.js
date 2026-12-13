import React, { useContext, useState } from "react";
import { motion } from "framer-motion";
import { FaBars, FaMoon, FaSun, FaTimes } from "react-icons/fa";
import { ThemeContext } from "../ThemeContext";
import { profile } from "../data";
import { ACCENT } from "./Section";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#resume", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [open, setOpen] = useState(false);
  const isDark = theme === "dark";

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`sticky top-0 z-50 backdrop-blur shadow-sm transition-colors duration-300 ${
        isDark ? "bg-gray-900/90 text-white" : "bg-white/90 text-gray-900"
      }`}
    >
      <div className="container mx-auto max-w-6xl flex justify-between items-center px-6 md:px-16 py-4">
        <a href="#home" onClick={(e) => go(e, "#home")} className="text-xl font-bold">
          {profile.name}
          <span style={{ color: ACCENT }}>.</span>
        </a>

        <ul className="hidden md:flex gap-8 font-semibold">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={(e) => go(e, l.href)} className="hover:opacity-70 transition-opacity">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <button onClick={toggleTheme} aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"} className="text-xl">
            {isDark ? <FaSun className="text-yellow-400" /> : <FaMoon className="text-gray-600" />}
          </button>
          <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="md:hidden text-xl">
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {open && (
        <ul className="md:hidden px-6 pb-4 space-y-3 font-semibold text-left">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={(e) => go(e, l.href)} className="block py-1">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </motion.nav>
  );
};

export default Navbar;
