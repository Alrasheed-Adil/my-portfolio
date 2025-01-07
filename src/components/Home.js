import React from "react";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { Typewriter } from "react-simple-typewriter";
import heroImage from "../assets/heroImage.png"; // Make sure this file exists

const Home = () => {
  return (
    <section className="dark:bg-white-900 dark:text-white transition-all duration-300">
      
      <div 
      className="container mx-auto px-6 md:px-16 flex flex-col-reverse md:flex-row items-center min-h-screen">

        {/* 🔥 Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="md:w-1/2 text-center md:text-left"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-sm uppercase text-white-600 dark:text-white-400 mb-2"
          >
            Welcome to my portfolio website!
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="text-4xl font-bold text-white-600 dark:text-white"
          >
            Hey folks, I'm{" "}
            <span className="text-blue-500" style={{ color: "#7D7DFB" }}>
              <Typewriter
                words={["Alrasheed", "Full Stack", "MERN Stack","Developer"]}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={50}
                deleteSpeed={50}
                delaySpeed={1000}
              />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="text-lg text-white-700 dark:text-white-300 mt-3"
          >
            I’m a full-stack web developer passionate about building responsive, 
            user-friendly applications. With expertise in React and backend frameworks 
            like Node.js, I deliver clean, efficient code and intuitive designs.
          </motion.p>

          {/* 🎯 Call-to-Action Button */}
          <motion.a
            href="#projects"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            style={{ backgroundColor: "#7D7DFB" }}
            className="mt-6 inline-flex items-center bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-full transition-all"
          >
            <span className="mr-2">See My Work</span>
            <FaArrowRight />
          </motion.a>
        </motion.div>

        {/* 🎨 Right Side - Developer Illustration */}
        
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="md:w-1/2 flex justify-center"
        >
                
          {/* <img src={heroImage} alt="Developer" className="w-4/5 md:w-full" /> */}
                    <img 
            src={heroImage} 
            alt="Developer" 
            className="w-4/5 md:w-4/5 lg:w-2/3 xl:w-4/5" 
          />
        
        
        </motion.div>
      
      </div>
    </section>
  );
};

export default Home;
