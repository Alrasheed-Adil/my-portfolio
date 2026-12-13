import React from "react";
import { motion } from "framer-motion";
import { FaApple, FaCheckCircle, FaExternalLinkAlt, FaGithub, FaStar } from "react-icons/fa";
import { featuredProject, products, projects } from "../data";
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

const ProjectGroup = ({ title, subtitle, items, card }) => (
  <div className="mt-14 text-left">
    <h3 className="text-2xl font-bold">{title}</h3>
    <p className="mt-1 opacity-70">{subtitle}</p>
    <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((p, i) => (
        <motion.article
          key={p.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: (i % 3) * 0.12, duration: 0.5 }}
          className={`rounded-xl p-6 flex flex-col transition-shadow hover:shadow-xl ${card}`}
        >
          <h4 className="text-xl font-semibold">{p.title}</h4>
          <p className="mt-3 flex-1 opacity-85">{p.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {p.repo && (
              <LinkButton href={p.repo} icon={<FaGithub />}>
                Code
              </LinkButton>
            )}
            {p.live && (
              <LinkButton href={p.live} icon={p.live.includes("apps.apple.com") ? <FaApple /> : <FaExternalLinkAlt />} primary>
                {p.liveLabel ?? "Live demo"}
              </LinkButton>
            )}
          </div>
        </motion.article>
      ))}
    </div>
  </div>
);

const Projects = () => {
  const card = useCardClass();
  return (
    <Section
      id="projects"
      eyebrow="Work"
      title="Selected"
      accent="projects"
      intro="Products running in production, and open-source projects where you can read every line."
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

      <ProjectGroup title="Live products" subtitle="In production, used by real customers." items={products} card={card} />
      <ProjectGroup title="Open source" subtitle="Side projects with the code on GitHub." items={projects} card={card} />
    </Section>
  );
};

export default Projects;
