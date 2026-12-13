import React, { useContext } from "react";
import { motion } from "framer-motion";
import { ThemeContext } from "../ThemeContext";

export const ACCENT = "#7D7DFB";

/** A page section with the shared heading style and the light/dark background. */
const Section = ({ id, eyebrow, title, accent, intro, children, alt = false }) => {
  const { theme } = useContext(ThemeContext);
  const isDark = theme === "dark";
  const bg = isDark ? (alt ? "bg-gray-800/40" : "bg-gray-900") : alt ? "bg-white" : "bg-gray-100";

  return (
    <section id={id} className={`py-20 scroll-mt-4 transition-colors duration-300 ${bg} ${isDark ? "text-white" : "text-gray-900"}`}>
      <div className="container mx-auto px-6 md:px-16 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          {eyebrow && (
            <p className="text-sm font-semibold uppercase tracking-widest mb-2" style={{ color: ACCENT }}>
              {eyebrow}
            </p>
          )}
          <h2 className="text-3xl md:text-4xl font-bold">
            {title} {accent && <span style={{ color: ACCENT }}>{accent}</span>}
          </h2>
          {intro && <p className="mt-4 max-w-2xl mx-auto text-lg opacity-80">{intro}</p>}
        </motion.div>
        {children}
      </div>
    </section>
  );
};

/** Card background that follows the theme. */
export const useCardClass = () => {
  const { theme } = useContext(ThemeContext);
  return theme === "dark" ? "bg-gray-800 text-white border border-gray-700" : "bg-white text-gray-900 border border-gray-200";
};

export const Tag = ({ children }) => (
  <span
    className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full"
    style={{ backgroundColor: "rgba(125,125,251,0.15)", color: ACCENT }}
  >
    {children}
  </span>
);

export default Section;
