import React from "react";
import { FaAws } from "react-icons/fa";
import { education, experience, profile } from "../data";
import { Section } from "./Layout";

/** Experience as ledger rows: the dates sit in the left column, the way entries are dated in a journal. */
const Resume = () => (
  <Section id="experience" title="Experience">
    <ol className="border-t border-ink">
      {experience.map((job) => (
        <li key={job.company} className="grid gap-2 border-b border-rule py-8 md:grid-cols-[9rem_1fr] md:gap-8">
          <p className="font-medium tabular-nums text-muted">{job.period}</p>
          <div>
            <h3 className="text-xl font-bold">
              {job.role}, {job.company}
            </h3>
            <p className="text-muted">{job.place}</p>
            <ul className="mt-4 max-w-measure list-disc space-y-2 pl-5 marker:text-rule">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>

    <div className="mt-10 grid gap-8 md:grid-cols-2">
      <div className="flex gap-4">
        <FaAws className="mt-1 shrink-0 text-4xl text-[#FF9900]" aria-hidden="true" />
        <div>
          <p className="font-bold">{profile.certification}</p>
          <p className="text-muted">Amazon Web Services, {profile.certDates}</p>
          <p className="mt-1 text-sm text-muted">
            Validation number <span className="break-all font-mono">{profile.certValidation}</span>,{" "}
            <a href={profile.certVerifyUrl} target="_blank" rel="noopener noreferrer" className="link">
              verify it here
            </a>
          </p>
        </div>
      </div>
      <div>
        <p className="font-bold">{education.degree}</p>
        <p className="text-muted">{education.school}</p>
      </div>
    </div>
  </Section>
);

export default Resume;
