import React, { useContext, useState } from "react";
import { FaBars, FaMoon, FaSun, FaTimes } from "react-icons/fa";
import { ThemeContext } from "../ThemeContext";
import { profile } from "../data";
import { Container } from "./Layout";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [open, setOpen] = useState(false);
  const dark = theme === "dark";

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <a href="#top" className="text-lg font-bold tracking-tight">
          {profile.name}
        </a>

        <nav aria-label="Sections" className="hidden md:block">
          <ul className="flex gap-7 font-medium">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-muted transition-colors hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <button
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            className="grid h-10 w-10 place-items-center text-muted hover:text-ink"
          >
            {dark ? <FaSun /> : <FaMoon />}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid h-10 w-10 place-items-center md:hidden"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </Container>

      {open && (
        <nav id="mobile-menu" aria-label="Sections" className="border-t border-rule md:hidden">
          <Container>
            <ul className="py-2">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)} className="block py-3 text-lg font-medium">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
