import React from "react";
import { motion } from "framer-motion";
import { FaCheckCircle, FaExternalLinkAlt, FaGithub, FaStar } from "react-icons/fa";
import { featuredProject, projects } from "../data";
import Section, { ACCENT, Tag, useCardClass } from "./Section";

const LinkButton = ({ href, icon, children, primary = false }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg transition-transform hover:scale-105 ${primary ? "text-white" : "border"}`}
    style={primary ? { backgroundColor: ACCENT } : { borderColor: ACCENT, color: ACCENT }}
  >
    {icon} {children}
  </a>
);

const Projects = () => {
  const card = useCardClass();
  return (
    <Section
      id="projects"
      eyebrow="Work"
      title="Selected"
      accent="projects"
      intro="Most of my day-to-day work is in private company repositories. These are public, so you can read the code."
    >
      <motion.article
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className={`rounded-2xl p-8 md:p-10 text-left mb-10 shadow-lg ${card}`}
        style={{ borderColor: ACCENT, borderWidth: 2 }}
      >
        <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider" style={{ color: ACCENT }}>
          <FaStar /> Flagship project
        </p>
        <h3 className="text-3xl font-bold mt-2">{featuredProject.title}</h3>
        <p className="mt-4 text-lg opacity-85 max-w-3xl">{featuredProject.summary}</p>
        <ul className="mt-6 grid md:grid-cols-2 gap-3">
          {featuredProject.highlights.map((h) => (
            <li key={h} className="flex gap-3 items-start">
              <FaCheckCircle className="mt-1 shrink-0" style={{ color: ACCENT }} />
              <span className="opacity-90">{h}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-2">
          {featuredProject.stack.map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </div>
        <div className="mt-8">
          <LinkButton href={featuredProject.repo} icon={<FaGithub />} primary>
            Read the code
          </LinkButton>
        </div>
      </motion.article>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 3) * 0.12, duration: 0.5 }}
            className={`rounded-xl p-6 text-left flex flex-col transition-shadow hover:shadow-xl ${card}`}
          >
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <p className="mt-3 flex-1 opacity-85">{p.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <LinkButton href={p.repo} icon={<FaGithub />}>
                Code
              </LinkButton>
              {p.live && (
                <LinkButton href={p.live} icon={<FaExternalLinkAlt />} primary>
                  Live demo
                </LinkButton>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
};

export default Projects;
