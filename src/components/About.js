import React from "react";
import heroImage from "../assets/heroImage.png";
import { about, profile } from "../data";
import { Section } from "./Layout";

const About = () => (
  <Section id="about" title="About me">
    <div className="grid gap-10 md:grid-cols-[1fr_15rem] md:gap-12">
      <div className="max-w-measure space-y-5 text-lg leading-relaxed">
        {about.intro.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
        <p className="text-muted">{profile.availability}</p>
      </div>

      <div className="order-first overflow-hidden rounded-2xl bg-panel md:order-none md:self-start">
        <img src={heroImage} alt={`Portrait of ${profile.name}`} className="mx-auto w-56 pt-4 md:w-full" />
      </div>
    </div>

    <dl className="mt-14 grid gap-8 border-t border-rule pt-10 md:grid-cols-3">
      {about.strengths.map((s) => (
        <div key={s.title}>
          <dt className="text-lg font-bold">{s.title}</dt>
          <dd className="mt-2 text-muted">{s.text}</dd>
        </div>
      ))}
    </dl>
  </Section>
);

export default About;
