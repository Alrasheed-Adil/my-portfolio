import React, { useContext, useState } from "react";
import { ThemeContext } from "../ThemeContext"; // Import Theme Context
import { motion } from "framer-motion"; // Import Framer Motion for animations
import { FaLinkedin, FaGithub } from "react-icons/fa"; // Import icons
import axios from "axios"; // Import Axios for API requests

const Contact = () => {
  const { theme } = useContext(ThemeContext);
  const isDarkMode = theme === "dark";

  // 🎯 State for form inputs
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);

  // 📝 Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 🚀 Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.firstName || !formData.lastName || !formData.message || !formData.email) {
      alert("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    setSuccess(null);

    try {
      const response = await axios.post("https://alrasheed.app.n8n.cloud/webhook/9a1a117c-f03b-4569-8a45-ded898a2400b", {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        message: formData.message,
      });

      if (response.status === 200) {
        setSuccess("Message sent successfully!");
        setFormData({ firstName: "", lastName: "", email: "", message: "" });
      } else {
        throw new Error("Failed to send message.");
      }
    } catch (error) {
      setSuccess("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className={`py-20 transition-all duration-300 ${
        isDarkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      }`}
    >
      <div className="container mx-auto px-6 md:px-16 max-w-4xl">
        {/* 🔥 Section Title with Animation */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold text-center mb-6"
        >
          📩 Let’s Work <span style={{ color: "#7D7DFB" }}>Together</span> 🤝
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-center text-lg mb-10 opacity-80"
        >
          Whether you have a project in mind or just want to say hi, feel free to reach out!
        </motion.p>

        {/* 📩 Contact Form Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className={`p-8 rounded-xl shadow-lg transition-all ${
            isDarkMode ? "bg-gray-800 text-white" : "bg-white text-gray-900"
          }`}
        >
          <form onSubmit={handleSubmit}>
            {/* 🔹 First & Last Name */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="First Name"
                  className={`w-full p-3 rounded-md outline-none border ${
                    isDarkMode ? "border-gray-700 bg-gray-700" : "border-gray-300 bg-gray-100"
                  } focus:border-blue-500`}
                  required
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Last Name"
                  className={`w-full p-3 rounded-md outline-none border ${
                    isDarkMode ? "border-gray-700 bg-gray-700" : "border-gray-300 bg-gray-100"
                  } focus:border-blue-500`}
                  required
                />
              </motion.div>
            </div>

            {/* 🔹 Email Input */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mt-6"
            >
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email (Optional)"
                className={`w-full p-3 rounded-md outline-none border ${
                  isDarkMode ? "border-gray-700 bg-gray-700" : "border-gray-300 bg-gray-100"
                } focus:border-blue-500`}
              />
            </motion.div>

            {/* 🔹 Message Input */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mt-6"
            >
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                placeholder="Type your message..."
                className={`w-full p-3 rounded-md outline-none border ${
                  isDarkMode ? "border-gray-700 bg-gray-700" : "border-gray-300 bg-gray-100"
                } focus:border-blue-500`}
                required
              ></textarea>
            </motion.div>

            {/* 🚀 Send Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
              type="submit"
              disabled={loading}
              style={{ backgroundColor: "#7D7DFB" }}
              className="w-full mt-6 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-md transition-all text-lg"
            >
              {loading ? "Sending..." : "Send Message 🚀"}
            </motion.button>

            {/* ✅ Success Message */}
            {success && (
              <p className="mt-4 text-center text-green-500 font-semibold">{success}</p>
            )}
          </form>
        </motion.div>

        {/* 🌍 Social Media Links with Animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mt-10"
        >
          <p className="text-lg mb-4">Or connect with me on:</p>
          <div className="flex justify-center space-x-6">
            <motion.a
              whileHover={{ scale: 1.2 }}
              transition={{ duration: 0.3 }}
              href="https://www.linkedin.com/in/alrasheed-adil-b29810254?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:text-blue-600 text-3xl"
            >
              <FaLinkedin />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2 }}
              transition={{ duration: 0.3 }}
              href="https://github.com/alrasheed-adil"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-gray-600 text-3xl"
            >
              <FaGithub />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
