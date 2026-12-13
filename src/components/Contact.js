import React, { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../data";
import { Container } from "./Layout";

// Messages go to an n8n workflow, which forwards them to my inbox.
const CONTACT_WEBHOOK = "https://alrasheed.app.n8n.cloud/webhook/9a1a117c-f03b-4569-8a45-ded898a2400b";

const EMPTY = { firstName: "", lastName: "", email: "", message: "" };

const Field = ({ label, children }) => (
  <label className="block">
    <span className="mb-1.5 block text-sm font-semibold">{label}</span>
    {children}
  </label>
);

const inputClass =
  "w-full rounded-lg border border-rule bg-surface px-3.5 py-2.5 text-ink placeholder:text-muted/70 focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/20";

const Contact = () => {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(CONTACT_WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      setForm(EMPTY);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="bg-panel py-20 text-on-panel md:py-28">
      <Container className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <h2 className="text-4xl font-extrabold leading-[1.05] tracking-[-0.02em] md:text-6xl">Hiring for payments, web or cloud work?</h2>
          <p className="mt-6 max-w-md text-lg text-on-panel/75">
            Send a message here, or email me directly.
          </p>
          <a href={`mailto:${profile.email}`} className="mt-8 inline-block break-all text-2xl font-bold underline decoration-on-panel/30 decoration-2 underline-offset-8 hover:decoration-on-panel md:text-3xl">
            {profile.email}
          </a>
          <div className="mt-8 flex gap-6 text-on-panel/80">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-on-panel">
              <FaLinkedin aria-hidden="true" className="text-xl" /> LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-on-panel">
              <FaGithub aria-hidden="true" className="text-xl" /> GitHub
            </a>
          </div>
        </div>

        <form onSubmit={onSubmit} className="rounded-2xl bg-paper p-6 text-ink md:p-8" noValidate={false}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="First name">
              <input name="firstName" value={form.firstName} onChange={onChange} autoComplete="given-name" className={inputClass} required />
            </Field>
            <Field label="Last name">
              <input name="lastName" value={form.lastName} onChange={onChange} autoComplete="family-name" className={inputClass} required />
            </Field>
          </div>
          <div className="mt-4">
            <Field label="Email">
              <input type="email" name="email" value={form.email} onChange={onChange} autoComplete="email" className={inputClass} required />
            </Field>
          </div>
          <div className="mt-4">
            <Field label="Message">
              <textarea name="message" value={form.message} onChange={onChange} rows={5} className={inputClass} required />
            </Field>
          </div>
          <button type="submit" disabled={status === "sending"} className="btn-ink mt-6 w-full justify-center py-3 disabled:opacity-60">
            {status === "sending" ? "Sending message…" : "Send message"}
          </button>
          <p role="status" className="mt-3 min-h-[1.5rem] text-center text-sm">
            {status === "sent" && <span className="text-credit">Message sent. I'll reply to the email you gave.</span>}
            {status === "error" && (
              <span className="text-debit">
                The message didn't send. Email me at {profile.email} instead.
              </span>
            )}
          </p>
        </form>
      </Container>
    </section>
  );
};

export default Contact;
