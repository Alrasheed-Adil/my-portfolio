import React from "react";
import { motion } from "framer-motion";
import { FaAws, FaGraduationCap } from "react-icons/fa";
import { education, experience, profile } from "../data";
import Section, { ACCENT, useCardClass } from "./Section";

const Resume = () => {
  const card = useCardClass();
  return (
    <Section id="resume" eyebrow="Experience" title="Where I've" accent="worked">
      <ol className="relative max-w-4xl mx-auto text-left border-l-2 pl-8 space-y-8" style={{ borderColor: ACCENT }}>
        {experience.map((job, i) => (
          <motion.li
            key={job.company}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="relative"
          >
            <span className="absolute -left-[41px] top-7 w-4 h-4 rounded-full" style={{ backgroundColor: ACCENT }} />
            <div className={`rounded-xl p-6 ${card}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-semibold">
                  {job.role} <span style={{ color: ACCENT }}>· {job.company}</span>
                </h3>
                <p className="text-sm font-semibold opacity-70">{job.period}</p>
              </div>
              <p className="text-sm opacity-60 mt-1">{job.place}</p>
              <ul className="mt-4 space-y-2 list-disc pl-5 opacity-90">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </motion.li>
        ))}
      </ol>

      <div className="max-w-4xl mx-auto mt-10 grid md:grid-cols-2 gap-6 text-left">
        <a
          href={profile.certVerifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`rounded-xl p-6 flex gap-4 items-start transition-shadow hover:shadow-xl ${card}`}
        >
          <FaAws className="text-4xl shrink-0" style={{ color: "#ff9900" }} />
          <div>
            <p className="font-semibold">{profile.certification}</p>
            <p className="text-sm opacity-70 mt-1">Amazon Web Services · Nov 2026 – Nov 2029</p>
            <p className="text-xs opacity-60 mt-2 break-all">Validation number {profile.certValidation}</p>
          </div>
        </a>
        <div className={`rounded-xl p-6 flex gap-4 items-start ${card}`}>
          <FaGraduationCap className="text-4xl shrink-0" style={{ color: ACCENT }} />
          <div>
            <p className="font-semibold">{education.degree}</p>
            <p className="text-sm opacity-70 mt-1">{education.school}</p>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Resume;
