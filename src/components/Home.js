import React from "react";
import { FaAws } from "react-icons/fa";
import { profile } from "../data";
import Journal from "./Journal";
import { Container } from "./Layout";

const Home = () => (
  <section id="top" className="pb-20 pt-14 md:pb-28 md:pt-24">
    <Container className="grid items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
      <div>
        <h1 className="text-[2.75rem] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-[4.5rem]">
          {profile.headline}
        </h1>
        <p className="mt-7 max-w-measure text-lg text-muted md:text-xl md:leading-relaxed">{profile.pitch}</p>

        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#work" className="btn-ink">
            See my work
          </a>
          <a href={`mailto:${profile.email}`} className="btn-line">
            Email me
          </a>
        </div>

        <a
          href={profile.certVerifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-flex items-center gap-3 text-sm text-muted hover:text-ink"
        >
          <FaAws className="text-3xl text-[#FF9900]" aria-hidden="true" />
          <span>
            {profile.certification}
            <br />
            <span className="link">Verify the certificate</span>
          </span>
        </a>
      </div>

      <Journal />
    </Container>
  </section>
);

export default Home;
