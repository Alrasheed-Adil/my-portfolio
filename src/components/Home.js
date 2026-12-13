import React from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaAws, FaGithub, FaLinkedin } from "react-icons/fa";
import { Typewriter } from "react-simple-typewriter";
import heroImage from "../assets/heroImage.png";
import { profile } from "../data";
import { ACCENT } from "./Section";

const Home = () => {
  return (
    <section id="home" className="dark:text-white transition-all duration-300">
      <div className="container mx-auto px-6 md:px-16 max-w-6xl flex flex-col-reverse md:flex-row items-center gap-10 min-h-[85vh] py-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="md:w-3/5 text-center md:text-left"
        >
          <a
            href={profile.certVerifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold px-3 py-1.5 rounded-full mb-5"
            style={{ backgroundColor: "rgba(255,153,0,0.15)", color: "#ff9900" }}
          >
            <FaAws className="text-lg" /> {profile.certification}
          </a>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Hi, I'm {profile.name}.
            <br />
            <span style={{ color: ACCENT }}>
              <Typewriter
                words={["Full Stack Developer.", "Payments and wallets.", "Web and mobile.", "Cloud architect."]}
                loop={0}
                cursor
                cursorStyle="|"
                typeSpeed={60}
                deleteSpeed={40}
                delaySpeed={1600}
              />
            </span>
          </h1>

          <p className="text-lg mt-5 opacity-85 max-w-xl mx-auto md:mx-0">{profile.pitch}</p>
          <p className="mt-3 text-sm opacity-70">
            {profile.location} · {profile.availability}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 justify-center md:justify-start">
            <a
              href="#projects"
              style={{ backgroundColor: ACCENT }}
              className="inline-flex items-center gap-2 text-white font-semibold py-3 px-6 rounded-full transition-transform hover:scale-105"
            >
              See my work <FaArrowRight />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 font-semibold py-3 px-6 rounded-full border-2 transition-transform hover:scale-105"
              style={{ borderColor: ACCENT, color: ACCENT }}
            >
              Get in touch
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-3xl p-2 opacity-80 hover:opacity-100">
              <FaGithub />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-3xl p-2 text-blue-500 hover:text-blue-400">
              <FaLinkedin />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="md:w-2/5 flex justify-center"
        >
          <img src={heroImage} alt={`Portrait of ${profile.name}`} className="w-3/4 md:w-full max-w-sm" />
        </motion.div>
      </div>
    </section>
  );
};

export default Home;
