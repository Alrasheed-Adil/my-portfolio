import React from "react";
import { motion } from "framer-motion";
import { skillGroups } from "../data";
import Section, { ACCENT, useCardClass } from "./Section";

const Skills = () => {
  const card = useCardClass();
  return (
    <Section id="skills" eyebrow="Skills" title="What I" accent="work with" alt>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
        {skillGroups.map((g, i) => (
          <motion.div
            key={g.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 3) * 0.1, duration: 0.5 }}
            className={`rounded-xl p-6 ${card}`}
          >
            <h3 className="text-lg font-semibold mb-4" style={{ color: ACCENT }}>
              {g.name}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((item) => (
                <li key={item} className="text-sm px-3 py-1.5 rounded-lg bg-gray-500/10">
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
