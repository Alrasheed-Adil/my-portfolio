import React from "react";
import { FaGithub } from "react-icons/fa";
import { featuredProject, openSource, products } from "../data";
import { ExternalLink, Section, Tags } from "./Layout";

/** A list of projects as rows: name on the left, what it is and where to see it on the right. */
const ProjectRows = ({ title, items }) => (
  <div className="mt-16">
    <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
    <ul className="mt-4 border-t border-ink">
      {items.map((p) => (
        <li key={p.title} className="grid gap-2 border-b border-rule py-6 md:grid-cols-[14rem_1fr] md:gap-8">
          <h4 className="text-lg font-bold">{p.title}</h4>
          <div>
            <p className="max-w-measure">{p.description}</p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
              <Tags items={p.stack} />
              <div className="flex gap-5">
                {p.note && <span className="text-sm text-muted">{p.note}</span>}
                {p.links.map((l) => (
                  <ExternalLink key={l.href} href={l.href}>
                    {l.label}
                  </ExternalLink>
                ))}
              </div>
            </div>
          </div>
        </li>
      ))}
    </ul>
  </div>
);

const Projects = () => (
  <Section id="work" title="Work" lede="Products in production, and open-source code you can read line by line.">
    <article className="rounded-2xl bg-surface p-7 ring-1 ring-rule md:p-10">
      <h3 className="text-3xl font-extrabold tracking-tight md:text-4xl">{featuredProject.title}</h3>
      <p className="mt-4 max-w-measure text-lg text-muted">{featuredProject.summary}</p>

      <table className="mt-8 w-full border-collapse border-t-2 border-ink text-left md:border-t-0">
        <caption className="sr-only">Problems the platform solves and how</caption>
        <thead className="hidden md:table-header-group">
          <tr className="border-b-2 border-ink">
            <th scope="col" className="w-2/5 pb-2 pr-6 font-semibold">
              What can go wrong
            </th>
            <th scope="col" className="pb-2 font-semibold">
              How it's prevented
            </th>
          </tr>
        </thead>
        <tbody>
          {featuredProject.decisions.map((d) => (
            <tr key={d.problem} className="block border-b border-rule py-3 align-top md:table-row md:py-0">
              <td className="block font-semibold md:table-cell md:py-3 md:pr-6 md:font-medium">{d.problem}</td>
              <td className="block text-muted md:table-cell md:py-3">{d.answer}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <Tags items={featuredProject.stack} />
        <a href={featuredProject.repo} target="_blank" rel="noopener noreferrer" className="btn-ink">
          <FaGithub aria-hidden="true" /> Read the code
        </a>
      </div>
    </article>

    <ProjectRows title="Live products" items={products} />
    <ProjectRows title="Open source" items={openSource} />
  </Section>
);

export default Projects;
