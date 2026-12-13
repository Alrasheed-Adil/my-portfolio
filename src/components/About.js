import React from "react";
import { motion } from "framer-motion";
import { stats, strengths } from "../data";
import Section, { ACCENT, useCardClass } from "./Section";

const About = () => {
  const card = useCardClass();
  return (
    <Section
      id="about"
      eyebrow="About"
      title="What I"
      accent="bring"
      intro="I take features from the database to the app store, and I care most about the parts that are easy to get wrong: money, reliability and the details customers notice."
      alt
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className={`rounded-xl p-6 text-center ${card}`}
          >
            <p className="text-4xl font-bold" style={{ color: ACCENT }}>
              {s.value}
            </p>
            <p className="mt-2 text-sm opacity-75">{s.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
        {strengths.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
            className={`rounded-xl p-6 ${card}`}
          >
            <h3 className="text-xl font-semibold" style={{ color: ACCENT }}>
              {s.title}
            </h3>
            <p className="mt-3 opacity-85 leading-relaxed">{s.text}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default About;
