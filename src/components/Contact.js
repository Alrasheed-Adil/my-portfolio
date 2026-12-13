import React, { useContext, useState } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import axios from "axios";
import { ThemeContext } from "../ThemeContext";
import { profile } from "../data";
import Section, { ACCENT, useCardClass } from "./Section";

// Messages go to an n8n workflow, which forwards them to my inbox.
const CONTACT_WEBHOOK = "https://alrasheed.app.n8n.cloud/webhook/9a1a117c-f03b-4569-8a45-ded898a2400b";

const EMPTY = { firstName: "", lastName: "", email: "", message: "" };

const Contact = () => {
  const { theme } = useContext(ThemeContext);
  const isDark = theme === "dark";
  const card = useCardClass();
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const inputClass = `w-full p-3 rounded-lg outline-none border focus:ring-2 focus:ring-indigo-300 ${
    isDark ? "border-gray-600 bg-gray-700" : "border-gray-300 bg-gray-50"
  }`;

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: "sending", message: "" });
    try {
      await axios.post(CONTACT_WEBHOOK, form);
      setStatus({ state: "sent", message: "Thanks, your message is on its way. I usually reply within a day." });
      setForm(EMPTY);
    } catch {
      setStatus({ state: "error", message: `That didn't go through. Please email me at ${profile.email} instead.` });
    }
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's work"
      accent="together"
      intro="Hiring for full-stack, payments or cloud work, or have a project in mind? Send me a message."
      alt
    >
      <div className="grid md:grid-cols-5 gap-8 max-w-5xl mx-auto text-left">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="md:col-span-2 space-y-4"
        >
          <a href={`mailto:${profile.email}`} className={`flex items-center gap-4 rounded-xl p-5 hover:shadow-lg transition-shadow ${card}`}>
            <FaEnvelope className="text-2xl" style={{ color: ACCENT }} />
            <span className="break-all">{profile.email}</span>
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-4 rounded-xl p-5 hover:shadow-lg transition-shadow ${card}`}>
            <FaLinkedin className="text-2xl text-blue-500" />
            <span>LinkedIn</span>
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-4 rounded-xl p-5 hover:shadow-lg transition-shadow ${card}`}>
            <FaGithub className="text-2xl" />
            <span>GitHub</span>
          </a>
          <p className="text-sm opacity-70 pt-2">
            {profile.location} · {profile.availability}
          </p>
        </motion.div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`md:col-span-3 rounded-xl p-6 md:p-8 space-y-4 ${card}`}
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <input name="firstName" value={form.firstName} onChange={onChange} placeholder="First name" aria-label="First name" className={inputClass} required />
            <input name="lastName" value={form.lastName} onChange={onChange} placeholder="Last name" aria-label="Last name" className={inputClass} required />
          </div>
          <input type="email" name="email" value={form.email} onChange={onChange} placeholder="Your email" aria-label="Your email" className={inputClass} required />
          <textarea name="message" value={form.message} onChange={onChange} rows="5" placeholder="Your message" aria-label="Your message" className={inputClass} required />
          <button
            type="submit"
            disabled={status.state === "sending"}
            style={{ backgroundColor: ACCENT }}
            className="w-full text-white font-semibold py-3 rounded-lg transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {status.state === "sending" ? "Sending…" : "Send message"}
          </button>
          {status.message && (
            <p role="status" className={`text-center font-medium ${status.state === "error" ? "text-red-500" : "text-green-500"}`}>
              {status.message}
            </p>
          )}
        </motion.form>
      </div>
    </Section>
  );
};

export default Contact;
