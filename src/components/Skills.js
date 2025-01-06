import React from "react";
import { useContext } from "react";
import { ThemeContext } from "../ThemeContext"; // Import Theme Context
import { motion } from "framer-motion";

// ✅ Skill Icons (Replace with Your Own Icons)
import htmlIcon from "../assets/icons/html.png";
import cssIcon from "../assets/icons/Tailwind.png";
import jsIcon from "../assets/icons/Javascript.png";
import reactIcon from "../assets/icons/react.png";
import nodeIcon from "../assets/icons/node.png";
import mongoIcon from "../assets/icons/mongo.png";
import flutterIcon from "../assets/icons/flutter.png";
import firebaseIcon from "../assets/icons/firebase.png";
import gitIcon from "../assets/icons/git.png";
import docker from "../assets/icons/docker.png";
import api from "../assets/icons/api.png";

const skills = [
  { id: 1, name: "HTML", icon: htmlIcon },
  { id: 2, name: "Tailwind", icon: cssIcon },
  { id: 3, name: "JavaScript", icon: jsIcon },
  { id: 4, name: "React", icon: reactIcon },
  { id: 5, name: "Node.js", icon: nodeIcon },
  { id: 6, name: "MongoDB", icon: mongoIcon },
  { id: 7, name: "Flutter", icon: flutterIcon },
  { id: 8, name: "Firebase", icon: firebaseIcon },
  { id: 9, name: "Git", icon: gitIcon },
  { id: 10, name: "Docker", icon: docker },
  { id: 11, name: "API Integration", icon: api },
];

const Skills = () => {
  const { theme } = useContext(ThemeContext);
  const isDarkMode = theme === "dark";

  return (
    <section
      id="skills"
      className={`py-20 transition-all duration-300 ${
        isDarkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      }`}
    >
      <div className="container mx-auto px-6 md:px-16">
        {/* 🔥 Section Heading with Fade-in Effect */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold text-center mb-10"
        >
          🛠️ Skills & <span style={{ color: "#7D7DFB" }}>Technologies</span>
        </motion.h2>

        {/* 🏆 Skill Icons Grid with Staggered Animation */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: { transition: { staggerChildren: 0.2 } },
          }}
          className="flex flex-wrap justify-center items-center gap-6"
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.id}
              variants={{
                hidden: { opacity: 0, scale: 0.8 },
                visible: { opacity: 1, scale: 1 },
              }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center group transition-transform transform hover:scale-110"
            >
              <motion.img
                whileHover={{ scale: 1.2 }}
                transition={{ duration: 0.4 }}
                src={skill.icon}
                alt={skill.name}
                className="w-20 h-20 md:w-24 md:h-24"
              />
              <p className="mt-2 text-lg font-medium group-hover:text-purple-400">
                {skill.name}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
