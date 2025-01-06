import React from "react";
import { motion } from "framer-motion";
import { useContext } from "react";
import { ThemeContext } from "../ThemeContext"; // Import Theme Context

// ✅ Project Images
import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.png";

const projects = [
  {
    id: 1,
    title: "Rapid Reach",
    description:
      "An AI-powered tool that generates and sends bulk emails to customers, optimizing marketing with smart automation and analytics.",
    image: project1,
    demoLink: "https://rapid-reach-7w39bkht8-alrasheeds-projects.vercel.app/",
  },
  {
    id: 2,
    title: "ZAT Website",
    description:
      "A scholarship application platform where students can search, apply, and track their scholarship applications effortlessly.",
    image: project2,
    demoLink: "https://zatedu.com",
  },
  {
    id: 3,
    title: "n8n Custom Nodes & Workflows",
    description:
      "Built custom n8n nodes and workflows to automate complex business tasks by integrating APIs, databases, and third-party services.",
    image: project3,
    demoLink: "https://n8n.io",
  },
];

const Projects = () => {
  const { theme } = useContext(ThemeContext);
  const isDarkMode = theme === "dark";

  return (
    <section
      id="projects"
      className={`py-20 transition-all duration-300 ${
        isDarkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      }`}
    >
      <div className="container mx-auto px-6 md:px-16">
        {/* 🔥 Section Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold text-center mb-10"
        >
          🚀 My Recent <span style={{ color: "#7D7DFB" }}>Projects</span>
        </motion.h2>

        {/* 🏆 Project Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className={`rounded-lg shadow-lg overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-2xl ${
                isDarkMode ? "bg-gray-800" : "bg-white"
              }`}
            >
              {/* 🎨 Project Image */}
              <div className="relative group">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                  src={project.image}
                  alt={project.title}
                  className="w-full h-56 object-cover transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <p className="text-white text-lg font-semibold">View Project</p>
                </div>
              </div>

              {/* 📌 Project Info */}
              <div className="p-6 flex flex-col items-center text-center">
                <h3 className="text-2xl font-semibold">{project.title}</h3>
                <p className="mt-2 h-16 flex items-center">{project.description}</p>

                {/* 🚀 Button */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.3, duration: 0.5 }}
                  className="mt-4"
                >
                  <a
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg transition-all"
                    style={{ backgroundColor: "#7D7DFB" }}
                  >
                    Watch Live
                  </a>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
