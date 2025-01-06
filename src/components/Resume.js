import React from "react";
import { useContext } from "react";
import { ThemeContext } from "../ThemeContext"; // Import Theme Context
import { motion } from "framer-motion";

// 📌 Experience Data
const experiences = [
    {
        year: "now",
        title: "MERN Stack Developer",
        company: "Freelancer",
        description:
          "Developed and maintained responsive web applications for various clients, Specialized in MERN Stack (MongoDB, Express.js, React, Node.js) and n8n automation workflows.",
 },
  {
    year: "2021",
    title: "Full-Stack Developer",
    company: "Strange Logic Ltd",
    description:
      "Built scalable SEO-focused web applications using React, Node.js, and MongoDB. Developed custom n8n nodes to automate processes and enhance business efficiency.",
  },
//   {
//     year: "2020",
//     title: "n8n Collaboration",
//     company: "Node Creator",
//     description:
//       "Created custom n8n nodes and workflows to automate business processes, integrating APIs, databases, and third-party services for streamlined automation.",
//   },
  {
    year: "2018",
    title: "Junior Front-End Developer",
    company: "Freelancer",
    description:
      "Developed and maintained responsive front-end applications using HTML, CSS, and JavaScript. Focused on delivering clean and accessible UI designs.",
  },
  
];

const Resume = () => {
  const { theme } = useContext(ThemeContext);
  const isDarkMode = theme === "dark";

  return (
    <section
      id="resume"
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
          💼 Professional <span style={{ color: "#7D7DFB" }}>Experience</span>
        </motion.h2>

        {/* 📜 Professional Summary */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center max-w-3xl mx-auto mb-12 text-lg opacity-90"
        >
          <p>
            🚀 Started as a <b>Junior Developer Freelancer</b>, working on front-end projects.
            Spent <b>two years</b> as a <b>Full-Stack Developer</b> at 
            <span style={{ color: "#7D7DFB" }}> Strange Logic Ltd</span>, a UK-based SEO company,
            where I built scalable applications and developed automation workflows using 
            <b> n8n</b>. Now, I am back as a <b>Freelancer</b>, specializing in web development and automation.
          </p>
        </motion.div>

        {/* 📌 Experience Timeline with Staggered Animation */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: { transition: { staggerChildren: 0.2 } },
          }}
          className="relative max-w-4xl mx-auto"
        >
          <div
            className={`border-l-4 transition-all duration-300 ${
              isDarkMode ? "border-blue-500" : "border-gray-400"
            } relative`}
          >
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, x: -50 },
                  visible: { opacity: 1, x: 0 },
                }}
                transition={{ duration: 0.6 }}
                className="mb-10 relative group transition-all duration-300 flex items-center"
              >
                {/* 🔵 Experience Year - Fixed Position & Theme */}
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  transition={{ duration: 0.3 }}
                  className={`absolute -left-16 top-6 w-12 h-12 text-lg font-bold rounded-full flex items-center justify-center shadow-lg`}
                  style={{
                    backgroundColor: `${isDarkMode ? "#7D7DFB" : "white"}`,
                  }}
                >
                  {exp.year}
                </motion.div>

                {/* ✨ Experience Content with Hover Effect */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className={`shadow-lg rounded-lg p-6 ml-12 transform transition-all duration-300 hover:shadow-xl w-full 
                    ${
                      isDarkMode
                        ? "bg-gray-800 text-white hover:bg-gray-700"
                        : "bg-white text-gray-900 hover:bg-gray-200"
                    }`}
                >
                  <h4 className="text-xl font-semibold">
                    {exp.title}{" "}
                    <span style={{ color: "#7D7DFB" }}>{exp.company}</span>
                  </h4>
                  <p className="mt-2">{exp.description}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;
